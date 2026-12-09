skills = ["js", "rust", "solana"]

skills[0] = "ts"          # badlo
skills.append("python")   # end mein jodo
skills.remove("rust")     # hatao

print(skills)      # ['ts', 'solana', 'python']
print(skills[0])   # ts
print(len(skills)) # 3

# List = ordered collection jo banne ke baad bhi change ho sakti hai (mutable). [] se banti hai.