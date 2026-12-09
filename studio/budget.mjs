// Integer microdollars avoid binary floating-point accumulation in reservations.
export class Budget {
  constructor(maximumUsd) {
    if(!Number.isFinite(maximumUsd)||maximumUsd<0)throw Error('Presupuesto inválido');
    this.maximum=Math.round(maximumUsd*1e6);this.reservations=new Map();
  }
  reserve(id,ceilingUsd) {
    if(!id || !Number.isFinite(ceilingUsd)||ceilingUsd<0)throw Error('Reserva inválida');
    const ceiling=Math.ceil(ceilingUsd*1e6),existing=this.reservations.get(id);
    if(existing){if(existing.ceiling!==ceiling)throw Error('Clave idempotente con otro máximo');return existing;}
    const committed=[...this.reservations.values()].reduce((n,r)=>n+(r.actual??r.ceiling),0);
    if(committed+ceiling>this.maximum)throw Error('Presupuesto insuficiente');
    const row={id,ceiling,actual:null,status:'reserved'};this.reservations.set(id,row);return row;
  }
  settle(id,actualUsd) {
    const row=this.reservations.get(id),actual=Math.round(actualUsd*1e6);
    if(!row || !Number.isFinite(actualUsd)||actualUsd<0 || actual>row.ceiling)throw Error('Coste fuera de reserva');
    if(row.actual!==null && row.actual!==actual)throw Error('Intento ya conciliado');
    row.actual=actual;row.status='settled';return row;
  }
  snapshot(){return {maximumUsd:this.maximum/1e6,rows:[...this.reservations.values()].map(r=>({id:r.id,reservedUsd:r.ceiling/1e6,actualUsd:r.actual===null?null:r.actual/1e6,status:r.status}))};}
}
