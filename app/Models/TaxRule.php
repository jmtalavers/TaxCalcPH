<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TaxRule extends Model
{
    protected $fillable = [
        'location_id',
        'basic_rate',
        'sef_rate',
        'idle_land_tax_rate'
    ];

    protected $casts = [
        'basic_rate' => 'decimal:2',
        'sef_rate' => 'decimal:2',
        'idle_land_tax_rate' => 'decimal:2',
    ];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}
