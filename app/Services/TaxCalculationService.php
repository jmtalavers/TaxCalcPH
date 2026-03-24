<?php

namespace App\Services;

class TaxCalculationService
{
    /**
     * Calculate Real Property Tax based on PH rules.
     */
    public function calculate(
        float $marketValue, 
        string $kind, 
        string $type, 
        float $taxRate, 
        float $sefRate = 1.0,
        float $discountRate = 0,
        int $monthsDelayed = 0,
        int $numQuarters = 4
    ): array {
        $assessmentLevel = $this->getAssessmentLevel($kind, $type, $marketValue);
        $assessedValue = $marketValue * ($assessmentLevel / 100);
        $basicTax = $assessedValue * ($taxRate / 100);
        $sefTax = $assessedValue * ($sefRate / 100);
        $annualSubTotal = $basicTax + $sefTax;

        $subTotal = ($annualSubTotal / 4) * $numQuarters;

        $discount = $subTotal * ($discountRate / 100);
        
        // Penalty is 2% per month, max 72% (36 months)
        $penaltyRate = min($monthsDelayed * 2, 72);
        $penalty = $subTotal * ($penaltyRate / 100);

        $totalTax = $subTotal - $discount + $penalty;

        return [
            'market_value' => $marketValue,
            'assessment_level' => $assessmentLevel,
            'assessed_value' => $assessedValue,
            'basic_tax' => $basicTax,
            'sef_tax' => $sefTax,
            'annual_sub_total' => $annualSubTotal,
            'num_quarters' => $numQuarters,
            'sub_total' => $subTotal,
            'discount' => $discount,
            'penalty' => $penalty,
            'total_tax' => $totalTax,
            'monthly' => $totalTax / 12,
        ];
    }

    private function getAssessmentLevel(string $kind, string $type, float $value): float
    {
        if ($kind === 'land') {
            if ($type === 'res') return 20;
            if ($type === 'agr') return 40;
            return 50; // Commercial/Industrial
        }

        if ($kind === 'machinery') {
            if ($type === 'res') return 40;
            if ($type === 'agr') return 40;
            return 80; // Commercial/Industrial
        }

        if ($kind === 'building') {
            if ($type === 'res') {
                if ($value <= 175000) return 0;
                if ($value <= 300000) return 10;
                if ($value <= 500000) return 20;
                if ($value <= 750000) return 25;
                if ($value <= 1000000) return 30;
                if ($value <= 2000000) return 35;
                if ($value <= 5000000) return 40;
                if ($value <= 10000000) return 50;
                return 60;
            }
            if ($type === 'com' || $type === 'ind') {
                if ($value <= 300000) return 25;
                if ($value <= 500000) return 30;
                if ($value <= 750000) return 35;
                if ($value <= 1000000) return 40;
                if ($value <= 2000000) return 45;
                if ($value <= 5000000) return 50;
                if ($value <= 10000000) return 60;
                return 70;
            }
            if ($type === 'agr') {
                if ($value <= 175000) return 25;
                if ($value <= 300000) return 30;
                if ($value <= 500000) return 35;
                if ($value <= 750000) return 40;
                if ($value <= 1000000) return 45;
                return 50;
            }
        }

        return 20;
    }
}
