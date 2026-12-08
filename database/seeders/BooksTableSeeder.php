<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB; 

class BooksTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run() 
    { 
        DB::table('books')->insert([
            ['title' => 'To Kill a Mockingbird', 'author' => 'Harper Lee', 'published_year' => 1960, 'genre' => 'Novel'], 
            ['title' => '1984', 'author' => 'George Orwell', 'published_year' => 1949, 'genre' => 'Dystopian'], 
            ['title' => 'Moby Dick', 'author' => 'Herman Melville', 'published_year' => 1851, 'genre' => 'Adventure'], 
        ]); 
    } 
}
