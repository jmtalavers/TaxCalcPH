<?php

namespace App\Filament\Resources;

use App\Models\TaxRule;
use Filament\Forms;
use Filament\Resources\Resource;
use Filament\Tables;

class TaxRuleResource extends Resource
{
    protected static ?string $model = TaxRule::class;
    protected static ?string $navigationIcon = 'heroicon-o-calculator';

    public static function form(Forms\Form $form): Forms\Form
    {
        return $form->schema([
            Forms\Components\Select::make('location_id')
                ->relationship('location', 'name')
                ->required()
                ->searchable(),
            Forms\Components\TextInput::make('basic_rate')
                ->numeric()
                ->suffix('%')
                ->default(2.0)
                ->required(),
            Forms\Components\TextInput::make('sef_rate')
                ->numeric()
                ->suffix('%')
                ->default(1.0)
                ->required(),
            Forms\Components\TextInput::make('idle_land_tax_rate')
                ->numeric()
                ->suffix('%')
                ->default(0),
        ]);
    }

    public static function table(Tables\Table $table): Tables\Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('location.name')->sortable()->searchable(),
            Tables\Columns\TextColumn::make('basic_rate')->suffix('%'),
            Tables\Columns\TextColumn::make('sef_rate')->suffix('%'),
            Tables\Columns\TextColumn::make('updated_at')->dateTime(),
        ]);
    }
}
