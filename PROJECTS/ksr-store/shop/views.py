from django.shortcuts import render
from django.http import HttpResponse, JsonResponse, Http404
from .data import PRODUCTS

# Create your views here.

def home(request):
    return render(request, "shop/home.html", {"products": PRODUCTS})

def about(request):
    return HttpResponse("About KSR Shop")

def product_list(request):
    query = request.GET.get("q", "").strip()
    products = PRODUCTS

    if query:
        products = [p for p in PRODUCTS if query.lower() in p["name"].lower()]

    return render(request, "shop/product_list.html", {"products": products})

def product_detail(request, product_id): # /shop/products/1
    product = next((p for p in PRODUCTS if p["id"] == product_id), None)

    if product is None:
        raise Http404("Product not found")

    return render(request, "shop/product_detail.html", {"product": product})

def category_product(request, category): # /shop/categories/books
    products = [p for p in PRODUCTS if p["category"].lower() == category.lower()]

    return render(request, "shop/product_list.html", {"products": products, "category": category, "query": ""})






