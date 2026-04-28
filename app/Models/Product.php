<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    /**
     * Поля, дозволені для масового заповнення.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'description',
        'price',
        'is_active',
    ];

    /**
     * Приведення типів атрибутів.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price'     => 'decimal:2',
        'is_active' => 'boolean',
    ];
}
