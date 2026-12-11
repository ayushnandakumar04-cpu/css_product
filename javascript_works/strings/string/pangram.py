word="the quick brown fox jumps over the lazy dog"

alpha="abcdefghijklmnopqrstuvwxyz"

isPangram=True

for al in alpha:

    if word!=al:
        
        isPangram=False
        break
    
print(isPangram)