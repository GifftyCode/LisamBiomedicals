<?php

declare(strict_types=1);

namespace Lisam;

/** Collects field errors and returns cleaned values */
final class Validate
{
    private array $errors = [];

    public function __construct(private array $data)
    {
    }

    public function text(string $field, int $max, bool $required = false, string $label = 'This field'): string
    {
        $value = trim(strip_tags((string) ($this->data[$field] ?? '')));
        $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
        if ($required && $value === '') {
            $this->errors[$field] = "$label is required.";
        } elseif (mb_strlen($value) > $max) {
            $this->errors[$field] = "$label is too long.";
        }
        return mb_substr($value, 0, $max);
    }

    public function email(string $field, bool $required = true): string
    {
        $value = $this->text($field, 190, $required, 'Email');
        if ($value !== '' && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
            $this->errors[$field] = 'Please enter a valid email address.';
        }
        return strtolower($value);
    }

    public function phone(string $field, bool $required = false): string
    {
        $value = $this->text($field, 40, $required, 'Phone');
        if ($value !== '' && strlen(preg_replace('/\D/', '', $value) ?? '') < 7) {
            $this->errors[$field] = 'Please enter a valid phone number.';
        }
        return $value;
    }

    public function oneOf(string $field, array $allowed, ?string $default = null): string
    {
        $value = (string) ($this->data[$field] ?? '');
        if (in_array($value, $allowed, true)) {
            return $value;
        }
        if ($default !== null) {
            return $default;
        }
        $this->errors[$field] = 'Please choose a valid option.';
        return '';
    }

    /** Add an error when a custom rule fails */
    public function check(bool $passes, string $field, string $message): void
    {
        if (!$passes && !isset($this->errors[$field])) {
            $this->errors[$field] = $message;
        }
    }

    public function failed(): bool
    {
        return $this->errors !== [];
    }

    public function errors(): array
    {
        return $this->errors;
    }

    /** Stop with a 422 and field errors if anything is invalid */
    public function orFail(): void
    {
        if ($this->failed()) {
            Http::error('Please check the highlighted fields.', 422, ['fields' => $this->errors]);
        }
    }
}
