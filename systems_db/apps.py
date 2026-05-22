from django.apps import AppConfig


class SystemsDbConfig(AppConfig):
    name = 'systems_db'

    def ready(self):
        import systems_db
