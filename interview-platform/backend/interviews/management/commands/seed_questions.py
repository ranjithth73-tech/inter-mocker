from django.core.management.base import BaseCommand
from interviews.models import QuestionBank


class Command(BaseCommand):
    def handle(self, *args, **kwargs):
        questions = [
            {
                "role": "Python Developer",
                "difficulty": "easy",
                "test": "What is the difference between list and tuple in python?",
            },
            {
                "role": "Python Developer",
                "difficulty": "medium",
                "text": "Explain decorators in python with an example",
            },
            {
                "role": "Python Developer",
                "difficulty": "hard",
                "text": "Explain metaclasses in python",
            },
        ]

        for q in questions:
            QuestionBank.objects.get_or_create(**q)

        self.stdout.write("Question seeded successfully")
