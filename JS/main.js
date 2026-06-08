AOS.init();

const morning = document.getElementById('sans-morning')
const noon = document.getElementById('sans-noon')
const afternoon = document.getElementById('sans-afternoon')
const evening = document.getElementById('sans-evening')
const midnight = document.getElementById('sans-midnight')
const night = document.getElementById('sans-night')
const select = document.getElementById('list')
const postSans=document.getElementById('post-sans')

select.addEventListener('change',function(event){
    if(event.target){
        if(event.target.value==1){
            noon.classList='hidden'
            afternoon.classList='hidden'
            evening.classList='hidden'
            midnight.classList='hidden'
            night.classList='hidden'
            morning.removeAttribute('class')
            postSans.innerHTML=morning.innerHTML
        }
        else if(event.target.value==2){
            morning.classList='hidden'
            afternoon.classList='hidden'
            evening.classList='hidden'
            midnight.classList='hidden'
            night.classList='hidden'
            noon.removeAttribute('class')
            postSans.innerHTML= noon.innerHTML
        }
        else if(event.target.value==3){
            morning.classList='hidden'
            noon.classList='hidden'
            evening.classList='hidden'
            midnight.classList='hidden'
            night.classList='hidden'
            afternoon.removeAttribute('class')
            postSans.innerHTML= afternoon.innerHTML
        }
        else if(event.target.value==4){
            morning.classList='hidden'
            afternoon.classList='hidden'
            noon.classList='hidden'
            midnight.classList='hidden'
            night.classList='hidden'
            evening.removeAttribute('class')
            postSans.innerHTML= evening.innerHTML
        }
        else if(event.target.value==5){
            morning.classList='hidden'
            afternoon.classList='hidden'
            evening.classList='hidden'
            noon.classList='hidden'
            night.classList='hidden'
            midnight.removeAttribute('class')
            postSans.innerHTML= midnight.innerHTML
        }
        else if(event.target.value==6){
            morning.classList='hidden'
            afternoon.classList='hidden'
            evening.classList='hidden'
            midnight.classList='hidden'
            noon.classList='hidden'
            night.removeAttribute('class')
            postSans.innerHTML= night.innerHTML
        }
    }

    
})

const data=document.getElementById('year')

let year=new Date()
let newyear=year.getFullYear()
data.innerHTML=newyear