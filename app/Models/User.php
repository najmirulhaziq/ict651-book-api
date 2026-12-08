<?php 
 
namespace App\Models; 
 
use Illuminate\Contracts\Auth\MustVerifyEmail; 
use Illuminate\Database\Eloquent\Factories\HasFactory; 
use Illuminate\Foundation\Auth\User as Authenticatable; 
use Illuminate\Notifications\Notifiable; 
use Laravel\Sanctum\HasApiTokens; // 1. Import this 
 
class User extends Authenticatable 
{ 
    use HasApiTokens, HasFactory, Notifiable; // 2. Add trait here 
 
    protected $fillable = [ 
        'name', 
        'email', 
        'password', 
    ]; 
 
    protected $hidden = [ 
        'password', 
        'remember_token', 
    ]; 
 
    protected $casts = [ 
        'email_verified_at' => 'datetime', 
        // Do NOT use 'password' => 'hashed' here (that is for Laravel 10+) 
    ]; 
} 