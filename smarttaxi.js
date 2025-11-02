let taxis = [
  { id: 1, position: 5, available: true, timeRemaining: 0, totalRides: 0 },
  { id: 2, position: 12, available: true, timeRemaining: 0, totalRides: 0 },
  { id: 3, position: 20, available: true, timeRemaining: 0, totalRides: 0 }
];

let requests = [
  { reqId: 1, position: 10, duration: 3, time: 0 },
  { reqId: 2, position: 3, duration: 4, time: 2 },
  { reqId: 3, position: 18, duration: 2, time: 4 },
  { reqId: 4, position: 7, duration: 5, time: 5 }
];

let queue = [];
let totalRides = 0;

function distanceTR(requestPos) {
  let dis = Infinity;
  let taxiPlusPro = null;
  for (let i = 0; i < taxis.length; i++) {
    if (taxis[i].available) {
      let currentDist = Math.abs(requestPos - taxis[i].position);
      if (currentDist < dis) {
        dis = currentDist;
        taxiPlusPro = taxis[i];
      }
    }
  }
  return { taxiPlusPro, dis };
}

function startRide(taxi, req, dis) {
  taxi.available = false;
  taxi.position = req.position;
  taxi.timeRemaining = req.duration;
  taxi.totalRides++;
  totalRides++;
  console.log(` Demande ${req.reqId} (pos ${req.position}) → Taxi ${taxi.id} (distance: ${dis})`);
}

function affich() {
  let time = 0;
  let maxtime = 15;
  console.log("=== Début de la simulation ===");
  while (time <= maxtime) {
    console.log(`\n Minute ${time}:`);
    let newRequests = [];
    for (let i = 0; i < requests.length; i++) {
      if (requests[i].time === time) {
        newRequests.push(requests[i]);
      }
    }
    if (newRequests.length > 0) {
      for (let req of newRequests) {
        let { taxiPlusPro, dis } = distanceTR(req.position);
        if (taxiPlusPro != null) {
          startRide(taxiPlusPro, req, dis);
        } else {
          queue.push(req);
          console.log(` Tous les taxis sont occupés → Demande ${req.reqId} ajoutée à la file d'attente`);
        }
      }
    } else {
      console.log("Aucun nouvel appel cette minute.");
    }
    for (let taxi of taxis) {
      if (!taxi.available) {
        taxi.timeRemaining--;
        if (taxi.timeRemaining <= 0) {
          taxi.available = true;
          console.log(`🚕 Taxi ${taxi.id} est libre maintenant (position ${taxi.position}).`);
          if (queue.length > 0) {
            let nextReq = queue.shift();
            let dis = Math.abs(taxi.position - nextReq.position);
            startRide(taxi, nextReq, dis);
          }
        }
      }
    }
    time++;
  }
  console.log("\n--- Rapport Final ---");
  for (let taxi of taxis) {
    console.log(`Taxi ${taxi.id}: ${taxi.totalRides} trajets, position finale ${taxi.position}`);
  }
  console.log(`Total des trajets effectués: ${totalRides}`);
}

affich();