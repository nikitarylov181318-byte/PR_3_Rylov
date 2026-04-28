<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Відображення списку всіх товарів.
     */
    public function index()
    {
        $products = Product::all();

        return Inertia::render('Products/Index', [
            'products' => $products,
        ]);
    }

    /**
     * Збереження нового товару у базі даних.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'is_active'   => 'boolean',
        ], [
            'name.required'  => 'Назва товару є обов\'язковою.',
            'name.max'       => 'Назва товару не може перевищувати 255 символів.',
            'price.required' => 'Ціна товару є обов\'язковою.',
            'price.numeric'  => 'Ціна повинна бути числовим значенням.',
            'price.min'      => 'Ціна не може бути від\'ємною.',
        ]);

        Product::create($validated);

        return redirect()->back();
    }

    /**
     * Видалення товару з бази даних.
     */
    public function destroy(Product $product)
    {
        $product->delete();

        return redirect()->back();
    }
}