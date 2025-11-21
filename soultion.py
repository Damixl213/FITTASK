#Task one 

name = "Summer"
age = 24
gender= "female"
laguage= "English"
smile = True


#   Suppose you take out a loan with a principal amount of #100,000. If the annual interest rate on the loan is 5% and you plan to repay it in 3 years, how much interest will you owe at the end of the loan term?

# For this task write a function called interest() that accepts the 3 parameters as input arguments and calculates the amount of interest owed at the end of the loan term. The 3 input arguments should be in the given order:

# The principle loan amount
# The annual interest rate
# The number of years in which the loan should be repayed
# Once you have written the function, call it with the provided parameters:

# Principal (P) = #100,000
# Rate (R) = 5% per annum
# Time (T) = 3 years

# Define a function named 'insterest' that accepts 3 parameters:
# P = Principal amount
# R = Interest rate
# T = Time in years



def insterest(P, R, T):

    # Calculate the interest using the simple interest formula:
    # Interest = (Principal * Rate * Time) / 100
    I = P * R * T / 100

    # Convert the interest to an integer (removes decimal part)
    amount = int(I)

    # Print out the result in a formatted sentence
    print(f'The interest is {I}, therefore the total number {amount}')


# Call the function and pass in the values:
# Principal = 100000, Rate = 5%, Time = 3 years
insterest(100000, 5, 3)


# Task 3 
mark = [10,15,10,9,18]  

