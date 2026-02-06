from random import randint

min = int(input("Please enter min value: "))
max = int(input("Please enter max value: "))

if (max < min):
    print("Invalid input - shutting down...")
else:
    rnd_number = randint(min, max)
    print(rnd_number)