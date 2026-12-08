# Immutable : we cannot change the value but we can change the referrence
# Note : Numbers are immutable we can change their reference only 
sugar_amount = 2;
print(f"Initial sugar:{sugar_amount}")
sugar_amount = 12;
print(f"Initial sugar:{sugar_amount}")
print(f"Id of 2 : {id(2)}") 
# Id of 2 : 140705552917656
print(f"Id of 12 : {id(12)}")
# Id of 12 : 140705552917976

# Mutable like set : they can be change in a memory
spice_mix = set()
print(f"Initial spice mix id : {id(spice_mix)}")
spice_mix.add("lemon")
spice_mix.add("idk")
print(f"Initial spice mix id : {id(spice_mix)}")