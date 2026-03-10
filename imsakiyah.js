const kotaSelect = document.getElementById("kota")
const tableBody = document.querySelector("#jadwalTable tbody")

const loading = document.getElementById("loading")
const errorMsg = document.getElementById("error")

const today = new Date().toISOString().split("T")[0]

const tahun = new Date().getFullYear()
const bulan = String(new Date().getMonth()+1).padStart(2,"0")


async function loadJadwal(id){

loading.style.display="block"
errorMsg.textContent=""
tableBody.innerHTML=""

try{

const res = await fetch(`https://api.myquran.com/v2/sholat/jadwal/${id}/${tahun}/${bulan}`)

if(!res.ok) throw new Error()

const data = await res.json()

renderTable(data.data.jadwal)

loading.style.display="none"

}catch{

loading.style.display="none"
errorMsg.textContent="Gagal memuat data"

}

}


function renderTable(jadwal){

tableBody.innerHTML=""

jadwal.forEach(item=>{

const tr=document.createElement("tr")

if(item.date===today){
tr.classList.add("today")
}

tr.innerHTML=`
<td>${item.tanggal}</td>
<td>${item.imsak}</td>
<td>${item.subuh}</td>
<td>${item.dzuhur}</td>
<td>${item.ashar}</td>
<td>${item.maghrib}</td>
<td>${item.isya}</td>
`

tableBody.appendChild(tr)

})

}


kotaSelect.addEventListener("change",function(){

if(this.value){
loadJadwal(this.value)
}

})