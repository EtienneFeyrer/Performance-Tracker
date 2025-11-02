import { UserPerformance } from "../constants";

export const getPerformance = (StudentId, returnData) => {
    const currentMonth = new Date().getMonth();
    const matchingEntries = returnData.filter(mileage => mileage.Student_ID === StudentId && new Date(mileage.ENTRY_Date).getMonth() === currentMonth);

    if (matchingEntries.length > 0) {
        const totalMileage = matchingEntries.reduce((sum, entry) => sum + entry.Mileage, 0);
        return totalMileage;
    } else {
        return "No entries found for this month!";
    }
};

export const getID= (Username, studentData) => {
    //console.log("Username:", Username);
    //console.log("StudentData:", studentData);
    const foundUser = studentData.find(user => user.username === Username);
        if(foundUser){
            return foundUser.StudentId;
        }    
        else{
            return "No entry found!"
    }
}


export const getPerformanceToday = (StudentId, DailyMileage) => {
    //console.log("DailyMileage", DailyMileage);
    const today = new Date().toISOString().split('T')[0]; 
    // Get today's date in YYYY-MM-DD format
    //console.log("Today:", today);

    // Filter for both StudentId and today's date
    const entriesForToday = DailyMileage.filter(
        entry => entry.Entry_Date.split('T')[0] === today && entry.Student_ID === StudentId
    );

    if (entriesForToday.length === 0) {
        return "No entry found";
    } else if (entriesForToday.length > 1) {
        return "Wait until Daily Mileage is updated";
    } else {
        const firstentry = entriesForToday[0];
        //console.log("StudentId:", StudentId);
        //console.log("firstentry:", firstentry);
        //console.log("firstentry.Student_ID:", firstentry.Student_ID);
        return firstentry.Mileage;
    }
};

export const getPerformanceMonth = (studentId, monthlyMileage) => {
    //console.log("MonthlyMileage2:", monthlyMileage);
    const today = new Date();
    const currentMonth = today.getMonth() + 1; // Months are zero-based, so add 1
    //console.log("MonthlyMileage2(current):", currentMonth)
    const currentYear = today.getFullYear();   // Get the current year

    // Function to check if the entry date is in the current month and year
    const isCurrentMonth = (entryDate) => {
        const entryDateObj = new Date(entryDate); // this conversion interpretes entries of april as 3 
        const entryMonth = entryDateObj.getMonth() + 2; // get months gets one less thats why 2
        //console.log("the converted date:", entryDateObj)
        //console.log("inside the iscuurent:", entryMonth)
        const entryYear = entryDateObj.getFullYear();
        return entryMonth === currentMonth && entryYear === currentYear;
    };

    const entriesForMonth = monthlyMileage.filter(entry => {
        const isCurrent = isCurrentMonth(entry.ENTRY_Date);
        //console.log("iteration throw month:", entry.ENTRY_Date);
        //console.log("solution:", isCurrent);
        const isStudentMatch = entry.Student_ID === studentId;
        return isCurrent && isStudentMatch;
    });

    if (entriesForMonth.length === 0) {
        return "No entry found";
    } else if (entriesForMonth.length > 1) {
        return "Wait until Monthly Mileage is updated";
    } else {
        const firstEntry = entriesForMonth[0];
        return firstEntry.Mileage;
    }
};


export const getSpot = (Student_ID, TotalMileage) => {const matchingEntries = TotalMileage.filter(mileage => mileage.Student_ID === Student_ID);
if(matchingEntries.length > 1){
    return 'Wait until Ranked List is updated';
}
else if( matchingEntries.length === 1){
    return matchingEntries[0].Rank;
}
else{
    return "No entry found for this month!";
}
}
