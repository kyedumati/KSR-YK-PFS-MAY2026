from django.db import models
from datetime import date
# Create your models here.

class Category(models.Model): # create table categories(name varchar(50) unique, slug varchar(60) unique);
    name = models.CharField(max_length=50, unique= True) #
    slug = models.SlugField(max_length=60, unique= True)


    class Meta:
        verbose_name_plural = "categories" # user friendly table name that i want to create

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=100, blank= False)  # not null ""
    brand = models.CharField(max_length=50, blank = True)
    price = models.DecimalField(max_digits=10, decimal_places=2) # 159999.30 #
    stock = models.PositiveIntegerField(default=0)  # default 0 constraint
    added_on = models.DateField(default = date.today)

    category = models.ForeignKey(Category, on_delete=models.PROTECT)

    def __str__(self):
        return self.name

