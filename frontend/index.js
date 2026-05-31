document.getElementById('ExpenseForm').addEventListener('submit',async(e)=>{
    e.preventDefault();
   const name = document.getElementById("name").value;
   const amount = document.getElementById("amount").value;
   const description=document.getElementById("description").value;
   const category = document.getElementById("category").value;

   try {
    const response = await fetch(
        "http://localhost:5000/expense/add-expense",
        {
         method:"POST",
         headers:{
            "Content-Type" :"Application/json"
         },
         body:JSON.stringify({
            name,
            amount,
            description,
            category
         })
        }
       
    );
    const data = await response.json();
    console.log(data);
    document.getElementById('ExpenseForm').reset();
    
   } catch (error) {
    console.log(error);
    
   }
})
// page refresh hone pr show all expense
window.addEventListener('DOMContentLoaded',async()=>{
   try {
      const response = await fetch('http://localhost:5000/expense/expenses');
      const expenses = await response.json();

       expenses.forEach(expense => {
         showExpenseOnScreen(expense);
         
       });
   } catch (error) {
      console.log(error);
      
   }
})

function showExpenseOnScreen(expense){
   const parent = document.getElementById('expenseList');
   const li = document.createElement('li');
   li.textContent=`${expense.amount}-${expense.description}-${expense.category}`;
   const deleteBtn = document.createElement('button');

   deleteBtn.textContent = 'Delete';

   deleteBtn.addEventListener('click', async () => {

      try {

         await fetch(
            `http://localhost:5000/expense/delete-expense/${expense.expense_id}`,
            {
               method: 'DELETE'
            }
         );

         parent.removeChild(li);

      } catch (error) {
         console.log(error);
      }

   });

   li.appendChild(deleteBtn);

   parent.appendChild(li);
}
  