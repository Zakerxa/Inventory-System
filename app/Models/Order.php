<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;
    protected $fillable = ['order_number', 'user_id', 'total_price', 'status', 'note'];

    function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    function user()
    {
        return $this->belongsTo(User::class);
    }   
}
