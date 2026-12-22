<?php
/**
 * EsseTech Secure: enquiry mailer for the chat box and the contact form.
 *
 * The site is static HTML; this one file is the only server code. It runs on
 * any PHP 8 host (Hostinger shared hosting included) and sends a plain-text
 * email with PHP's mail(). No database, no dependencies.
 *
 * Settings: change these two lines if the mailbox changes.
 *   TO   = where enquiries arrive.
 *   FROM = sender address. Must be a mailbox on this domain (create it in
 *          hPanel > Emails), otherwise the host may refuse or junk the mail.
 */
const TO   = 'info@essetech-secure.tech';
const FROM = 'info@essetech-secure.tech';
const SITE = 'EsseTech Secure';

const SERVICES = [
    'Managed Detection & Response', 'SOC Monitoring', 'Incident Response', 'Cloud Security',
    'Identity & Access Management', 'Data Protection', 'Vulnerability Assessments',
    'Cyber Risk Assessments', 'Other / not sure',
];
// Other sites allowed to post here, e.g. the GitHub Pages preview while testing.
// The site's own domain is always allowed.
const ALLOWED_ORIGINS = ['https://surendrasinghdev.github.io'];
const RATE_LIMIT = 5;      // messages ...
const RATE_WINDOW = 600;   // ... per 10 minutes per visitor

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $code, array $body): never {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

// One line of text: no line breaks (stops email header injection), trimmed, capped.
function line(string $key, int $max): string {
    $v = trim(preg_replace('/[\r\n\t]+/', ' ', (string)($_POST[$key] ?? '')));
    return mb_substr($v, 0, $max);
}

// Only accept posts from this website's own pages (and the allowed origins above).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$sameHost = $origin !== '' && parse_url($origin, PHP_URL_HOST) === parse_url('//' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Methods: POST');
    header('Access-Control-Allow-Headers: Accept, Content-Type');
    header('Vary: Origin');
}
if ($origin !== '' && !$sameHost && !in_array($origin, ALLOWED_ORIGINS, true)) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    reply(204, []);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}


// Honeypot: a hidden field people never fill in. Pretend success to bots.
if (trim((string)($_POST['company_website'] ?? '')) !== '') {
    reply(200, ['ok' => true]);
}

$name    = line('name', 100);
$email   = line('email', 160);
$phone   = line('phone', 40);
$company = line('company', 120);
$service = line('service', 80);
$source  = line('source', 40) ?: 'website';
$message = trim(str_replace("\r\n", "\n", (string)($_POST['message'] ?? '')));
$message = mb_substr($message, 0, 4000);

$errors = [];
if ($name === '') $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if ($message === '') $errors[] = 'message';
if ($service !== '' && !in_array($service, SERVICES, true)) $service = 'Other / not sure';
if ($errors) reply(422, ['ok' => false, 'error' => 'invalid', 'fields' => $errors]);

// Simple per-visitor rate limit, kept in the server's temp folder.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = sys_get_temp_dir() . '/essetech-rl-' . hash('sha256', $ip . __FILE__);
$now = time();
$hits = array_filter((array)json_decode((string)@file_get_contents($file), true), fn($t) => is_int($t) && $t > $now - RATE_WINDOW);
if (count($hits) >= RATE_LIMIT) reply(429, ['ok' => false, 'error' => 'rate']);
$hits[] = $now;
@file_put_contents($file, json_encode(array_values($hits)), LOCK_EX);

$subject = 'New enquiry' . ($service !== '' ? ": $service" : '') . " ($name)";
$body = implode("\n", array_filter([
    "New enquiry from the " . SITE . " website ($source)",
    str_repeat('-', 48),
    "Name:     $name",
    "Email:    $email",
    $phone !== '' ? "Phone:    $phone" : null,
    $company !== '' ? "Company:  $company" : null,
    $service !== '' ? "Service:  $service" : null,
    '',
    'Message:',
    $message,
    '',
    str_repeat('-', 48),
    'Sent ' . gmdate('Y-m-d H:i') . ' UTC. Reply to this email to answer ' . $name . ' directly.',
], fn($l) => $l !== null));

$headers = implode("\r\n", [
    'From: ' . mb_encode_mimeheader(SITE . ' Website', 'UTF-8') . ' <' . FROM . '>',
    'Reply-To: ' . mb_encode_mimeheader(trim(preg_replace('/[<>"\\\\:;,@()\[\]]+/', ' ', $name)) ?: 'Website visitor', 'UTF-8') . " <$email>",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: EsseTech-Site',
]);

$sent = mail(TO, mb_encode_mimeheader($subject, 'UTF-8'), $body, $headers, '-f' . FROM);
reply($sent ? 200 : 500, ['ok' => $sent]);
