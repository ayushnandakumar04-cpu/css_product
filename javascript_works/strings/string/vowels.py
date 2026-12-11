
word="supercalifacultytype"

vowels="aeiou"

vCount=0

cCount=0

for char in word:

     if char==vowels:
          
       vCount+=1

     else:
        cCount+=1


print("vowel count=",vCount)

print("constant count=",cCount)

