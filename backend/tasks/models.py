from django.db import models

class Task(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, default='')
    done = models.BooleanField(default=False)
    priority = models.CharField(max_length=10, default='med')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title