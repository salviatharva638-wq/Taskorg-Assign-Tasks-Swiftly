from datetime import datetime , timedelta
today = datetime.now()
days = 0.0
hours = 0.0
minutes = 0.0
seconds = 0.0
task=input("Enter task:\n ")
while True:
   choice = int(input("Set deadline components-->(1) days,(2) hours,(3) minutes,(4) seconds,(5)Done/Exit:\n"))
   match (choice):
        case 1:days = float(input("Enter number of days from today:\n"))
        case 2:hours = float(input("Enter number of hours from today:\n"))
        case 3:minutes = float(input("Enter number of minutes from today:\n"))
        case 4:seconds = float(input("Enter number of seconds from today:\n"))
        case 5:break
        case _:print("Invalid Operation. Please Choose 1-5.")


set_time = today + timedelta(days=days,hours=hours,minutes=minutes,seconds=seconds)
current_time = today.strftime("%d-%m-%Y %H:%M:%S")
deadline_time = set_time.strftime("%d-%m-%Y %H:%M:%S")

print("***Task Saved Sucessfully***")
print("Task: ",task)
print(f"Current_Time: {current_time}")
print(f"DeadLine Time: {deadline_time}")



