from faker import Faker
fake = Faker()

def default_kpi_colors():
    return {
        "successColor": "#2F9E44",
        "successColorSecondary": "#C7EBCF",
        "warningColor": "#F2B41C",
        "warningColorSecondary": "#FFE7AA",
        "destructiveColor": "#D64545",
        "destructiveColorSecondary": "#F7C7C7",
    }


def default_charts_colors():
    return {
        "primary": "#F2B41C",
        "secondary": "#F2B41C99",
        "accent": "#F2B41CCC",
    }

def default_username():
    return f"{fake.name().replace(" ", "")}"
    

default_username()