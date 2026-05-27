# TeamManager

Users:
-authentication
-authorization
-rolebasedacces based on user Type(Admin,Manager,Technical Staff

Authentication:
-using  passport strategy middleware
-passport local,for session based
-password hahing using bcrypt

Authoization:
-checking and making sure one user type does not access the endpoints of another
-same user types do not wrongly access the resources of other user of same user type(only manager1 can view teams of manager1)

Admin:
-can  see all users.
-can see all teams

Manager:
-can create new teams
-can add and remove members from them
-can create task 
-can update tas dealine
-can assign tasks to team members
-can view all teams under manager+  all team members of one team +  tasks teams are performing
-delete a task

Staff:
-can view his task summary
-can update a task progress status
-can view all the tasks assigned to him

ca
