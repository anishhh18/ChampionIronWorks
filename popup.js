const newhtml = `
    <div class="popup h-60 w-80 border p-5">
        <div class="flex justify-between items-center">
          <span class="text-2xl">Contact us</span>
          <span class="closeBtn border rounded-full material-symbols-outlined cursor-pointer">close</span>
        </div>
        <div class="flex flex-col gap-2.5 mt-2.5">
          <a href="https://wa.me/919830223865"  target="_blank">Whatsapp : 9830223865</a>
          <a href="mailto:ciworks2020@gmail.com">Mail : ciworks2020@gmail.com</a>
          <a href="https://maps.app.goo.gl/4TdJL3ztRQVtYeiF9" target="_blank">Address : 6A, Indian Mirro Street, Kolkata - 700013</a>
        </div>
        <div class="border mt-2.5 text-center">
          <a href="https://maps.app.goo.gl/4TdJL3ztRQVtYeiF9" target="_blank">Call us</a>
        </div>
    </div>`;
const popupBody = document.body;
const appear = document.querySelectorAll(".contactBtn");
appear.forEach((btn)=>{
  btn.addEventListener("click", () => {
  if(document.querySelector(".popup")){
    console.log("already Exists")
    return;
  }else{
    console.log("new element formed")
    const newEle = document.createElement("div");
  newEle.innerHTML=newhtml;
  newEle.classList.add(
  "popupOverlay",
  "fixed",
  "inset-0",
  "flex",
  "justify-center",
  "items-center",
  "bg-black/30",
  "backdrop-blur-sm"
);
  popupBody.appendChild(newEle)
  const close = newEle.querySelector(".closeBtn");
  close.addEventListener("click",()=>{
    newEle.remove();
  })
  }
  
});
})
