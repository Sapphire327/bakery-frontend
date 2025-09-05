export enum Foods  {
    cookies,
    croissant,
    donat,
    eclair,
    cake
}
export enum Drinks{
    tea,
    coffee,
    juice
}
export type Food={
    type:Foods,
    text:string,
    imgName:string,
    width:string
}
export type Drink = Omit<Food,'type'> & {
    type:Drinks,
}