from django.urls import path
from . import  views

app_name = 'shop'

urlpatterns = [ # is a combination of multiple paths
    path('', views.home, name='home'), # first argument path, second arguments refers the python function, last
    path('about/', views.about, name='about'),
    path('product_list/', views.product_list, name='product_list'),
    path('products/<int:product_id>/', views.product_detail, name='product_details'),
    path('category/<slug:category>/', views.category_product, name='category'),
]