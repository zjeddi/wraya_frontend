import { UserDebtCredit } from './finance/user-debt-credit';
export class User {
    public id: number = 0;
    public control: number = 0;
    public ip: string = "";
    public uname: string = "";
    public pass: string = "";
    public ncode: string = "";
    public ppass: string = "";
    public token: string = "";
    public type: string = "";
    public prefix: string = "";
    public name: string = "";
    public family: string = "";
    public scourse: string = "";
    public ssemester: string = "";
    public sclass: string = "";
    public img: string = "";
    public debtcredit: UserDebtCredit = new UserDebtCredit();
    public bills: Array<any> = [];
    public cheques: Array<any> = [];
}
