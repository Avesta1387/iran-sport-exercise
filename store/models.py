from django.db import models

# Create your models here.


class Category(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=150)


class Product(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=160)
    category = models.ForeignKey(
        to=Category, on_delete=models.CASCADE, null=True, blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)


class Size(models.Model):
    name = models.CharField(max_length=50)


class Color(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=100)


class ProductVariant(models.Model):
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name="variants"
    )

    color = models.ForeignKey(Color, on_delete=models.CASCADE, null=True, blank=True)

    size = models.ForeignKey(Size, on_delete=models.CASCADE, null=True, blank=True)

    price = models.DecimalField(max_digits=12, decimal_places=0)

    stock = models.PositiveIntegerField(default=0)

    class Meta:
        constraints=[
            models.UniqueConstraint(
                fields=["product","color","size"],
                name="unique_product_variant"
            )
        ]


class Features(models.Model):
    slug = models.SlugField()
    name = models.CharField(max_length=150)
    product = models.ForeignKey(
        Product, on_delete=models.PROTECT, related_name="features"
    )

    value = models.CharField(max_length=255)

    class Meta:
        constraints=[
            models.UniqueConstraint(
                fields=["product","name"],
                name="unique_product_feature"
            )
        ]

class ProductImage(models.Model):
    product=models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='images'
    )

    image=models.ImageField(upload_to='products/',default='default.png')

    is_main=models.BooleanField(default=False)

    order=models.PositiveIntegerField(default=0)

    class Meta:
        ordering=["order"]
    def __str__(self):
        return f"{self.product.name} - image"
