from django.contrib import admin
from store.models import Product,Color,Category,Size,Features,ProductVariant,ProductImage

# Register your models here.
class ProductAdmin(admin.ModelAdmin):
    empty_value_display="-empty-"
    list_display=["name","slug","category","created_at"]
    search_fields=["slug"]

class ProductVariantAdmin(admin.ModelAdmin):
    pass

class ColorAdmin(admin.ModelAdmin):
    pass

class CategoryAdmin(admin.ModelAdmin):
    pass

class FeaturesAdmin(admin.ModelAdmin):
    pass

class SizeAdmin(admin.ModelAdmin):
    pass

class ProductImageAdmin(admin.ModelAdmin):
    pass

admin.site.register(Product,ProductAdmin)
admin.site.register(Size,SizeAdmin)
admin.site.register(Features,FeaturesAdmin)
admin.site.register(Category,CategoryAdmin)
admin.site.register(Color,ColorAdmin)
admin.site.register(ProductVariant,ProductVariantAdmin)
admin.site.register(ProductImage,ProductImageAdmin)