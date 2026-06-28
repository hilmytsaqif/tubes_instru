const client = mqtt.connect(

"wss://2e2a7f1322034ce6902d60cb83f9066e.s1.eu.hivemq.cloud:8884/mqtt",

{

username:"instru",

password:"Instru123"

}

);

const suhuData=[];

const waktu=[];

const ctx=document.getElementById("chart");

const chart=new Chart(ctx,{

type:"line",

data:{

labels:waktu,

datasets:[{

label:"Suhu",

data:suhuData

}]

}

});

client.on("connect",()=>{

console.log("MQTT Connected");

client.subscribe("esp32/sortir/#");

});

client.on("message",(topic,message)=>{

let msg=message.toString();

switch(topic){

case "esp32/sortir/suhu":

let s=JSON.parse(msg);

document.getElementById("suhu").innerHTML=s.suhu+" °C";

document.getElementById("hum").innerHTML=s.kelembapan+" %";

waktu.push("");

suhuData.push(s.suhu);

if(waktu.length>20){

waktu.shift();

suhuData.shift();

}

chart.update();

break;

case "esp32/sortir/ldr":

let l=JSON.parse(msg);

ldr1.innerHTML=l.ldr1;

ldr2.innerHTML=l.ldr2;

ldr3.innerHTML=l.ldr3;

break;

case "esp32/sortir/warna":

warna.innerHTML=msg;

break;

case "esp32/sortir/counter":

let c=JSON.parse(msg);

merah.innerHTML=c.merah;

biru.innerHTML=c.biru;

hijau.innerHTML=c.hijau;

break;

case "esp32/sortir/alarm":

alarm.innerHTML=(msg=="1")?"AKTIF":"OFF";

break;

case "esp32/sortir/relay/status":

relay.innerHTML=msg;

break;

case "esp32/sortir/sistem/status":

statusSistem.innerHTML=msg;

break;

}

});

function resetCounter(){

client.publish(

"esp32/sortir/counter/reset",

"RESET"

);

}