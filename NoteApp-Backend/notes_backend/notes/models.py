from django.db import models

class Note(models.Model):
    CATEGORY_CHOICES = [
        ("note", "Note"),
        ("question", "Question Bank"),
        ("todo", "To-do"),
    ]
    title = models.CharField(max_length=100)
    content = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="note")

    def __str__(self):
        return f"{self.title} ({self.category})"
