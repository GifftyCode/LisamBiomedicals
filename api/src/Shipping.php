<?php

declare(strict_types=1);

namespace Lisam;

/** Delivery zones and fees in naira. PLACEHOLDER FEES: confirm with Lisam before launch. */
final class Shipping
{
    public const ZONES = [
        'abuja' => ['label' => 'Within Abuja (FCT)', 'fee' => 5000, 'eta' => '1 to 2 working days'],
        'nigeria' => ['label' => 'Elsewhere in Nigeria', 'fee' => 10000, 'eta' => '2 to 5 working days'],
    ];

    public const STATES = [
        'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta',
        'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
        'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
        'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
    ];

    /** The fee follows the delivery state, so it cannot be chosen separately */
    public static function zoneFor(string $state): string
    {
        return $state === 'FCT Abuja' ? 'abuja' : 'nigeria';
    }
}
