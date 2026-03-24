<?php

namespace App\Services;

class TaxCalculationService
{
    /**
     * Calculate Real Property Tax based on PH rules.
     */
    public function calculate(float $marketValue, float $assessmentLevel, float $taxRate, float $sefRate = 1.0): array
    {
        $assessedValue = $marketValue * ($assessmentLevel / 100);
        $basicTax = $assessedValue * ($taxRate / 100);
        $sefTax = $assessedValue * ($sefRate / 100);
        $totalTax = $basicTax + $sefTax;

        return [
            'market_value' => $marketValue,
            'assessed_value' => $assessedValue,
            'basic_tax' => $basicTax,
            'sef_tax' => $sefTax,
            'total_tax' => $totalTax,
            'monthly' => $totalTax / 12,
        ];
    }
}
