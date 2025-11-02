# Guide for Linux
1.  Transfer the Sql database into SQL query(C:\Users\Dell\Documents\script.sql)
2.  create a VM on virtual box wich is linux based with a bridged adapter
3.  Download react, vite, node and java on Linux-VM
4.  download Mysql on Linux VM
5.  execute the sql query to transfer server data(can be found in C:\Users\Dell\Documents\script.sql)
6.  download git and clone this repository
7.  Transfer the .bat files from the windows system into linux shell scripts watch the path diffrence
8.  try starting the app and install other prerequisites
   
------------DONE--------------------------------------------------------------------------------------
    
To run the web app on a different network, update the hardcoded IP address (192.169.0.108) throughout the code by replacing all its occurrences with the IP address of the virtual machine (VM). You have to replace it in the following files: src/App.jsx, src/componenta/PerformanceInput.jsx, server.js. To find the VM's IP address, use the ifconfig command on Linux or ipconfig on Windows.
You can always check the status of the service:  sudo systemctl status my-webapp.service.
