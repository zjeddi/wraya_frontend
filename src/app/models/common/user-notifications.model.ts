import { CacheService } from './../../services/cache.service';

export class UserNotifications {
    today: boolean = false;
    album: boolean = false;
    news: boolean = false;
    message: boolean = false;
    karbarg: boolean = false;
    yreport: boolean = false;
    mreport: boolean = false;
    mtreport: boolean = false;
    preport: boolean = false;
    ptreport: boolean = false;
    dreport: boolean = false;
    pdreport: boolean = false;
    noexercise: boolean = false;
    homework: boolean = false;
    applause: boolean = false;
    absence: boolean = false;
    lateness: boolean = false;
    diciplinary: boolean = false;
    outest: boolean = false;
    fight: boolean = false;
    exam: boolean = false;
    dexam: boolean = false;
    vote: boolean = false;

    load(notifications: number)
    {
        this.today = this.today || ((notifications & 1) === 1);
        this.album = this.album || ((notifications & 2) === 2);
        this.news = this.news || ((notifications & 4) === 4);
        this.message = this.message || ((notifications & 8) === 8);
        this.karbarg = this.karbarg || ((notifications & 16) === 16);
        this.yreport = this.yreport || ((notifications & 32) === 32);
        this.mreport = this.mreport || ((notifications & 64) === 64);
        this.mtreport = this.mtreport || ((notifications & 128) === 128);
        this.preport = this.preport || ((notifications & 256) === 256);
        this.ptreport = this.ptreport || ((notifications & 512) === 512);
        this.dreport = this.dreport || ((notifications & 1024) === 1024);
        this.pdreport = this.pdreport || ((notifications & 2048) === 2048);
        this.noexercise = this.noexercise || ((notifications & 4096) === 4096);
        this.homework = this.homework || ((notifications & 8192) === 8192);
        this.applause = this.applause || ((notifications & 16384) === 16384);
        this.absence = this.absence || ((notifications & 32768) === 32768);
        this.lateness = this.lateness || ((notifications & 65536) === 65536);
        this.diciplinary = this.diciplinary || ((notifications & 131072) === 131072);
        this.fight = this.fight || ((notifications & 131072) === 131072);
        this.outest = this.outest || ((notifications & 262144) === 262144);
        this.exam = this.exam || ((notifications & 524288) === 524288);
        this.dexam = this.dexam || ((notifications & 1048576) === 1048576);
        this.vote = this.vote || ((notifications & 2097152) === 2097152);
    }

    copy(notifications: UserNotifications) {
        this.today = notifications.today;
        this.album = notifications.album;
        this.news = notifications.news;
        this.message = notifications.message;
        this.karbarg = notifications.karbarg;
        this.yreport = notifications.yreport;
        this.mreport = notifications.mreport;
        this.mtreport = notifications.mtreport;
        this.preport = notifications.preport;
        this.ptreport = notifications.ptreport;
        this.dreport = notifications.dreport;
        this.pdreport = this.pdreport;
        this.noexercise = notifications.noexercise;
        this.homework = notifications.homework;
        this.applause = notifications.applause;
        this.absence = notifications.absence;
        this.lateness = notifications.lateness;
        this.diciplinary = notifications.diciplinary;
        this.fight = notifications.fight;
        this.outest = notifications.outest;
        this.exam = notifications.exam;
        this.dexam = notifications.dexam;
        this.vote = notifications.vote;
    }

    reset(item: string) {
        if (item === "today") {
            this.today = false;
        } else if (item === "news") {
            this.news = false;
        } else if (item === "album") {
            this.album = false;
        } else if (item === "message") {
            this.message = false;
        } else if (item === "karbarg") {
            this.karbarg = false;
        } else if (item === "yreport") {
            this.message = false;
        } else if (item === "mreport") {
            this.mreport = false;
        } else if (item === "mtreport") {
            this.mtreport = false;
        } else if (item === "preport") {
            this.preport = false;
        } else if (item === "ptreport") {
            this.ptreport = false;
        } else if (item === "dreport") {
            this.dreport = false;
        } else if (item === "pdreport") {
            this.pdreport = false;
        } else if (item === "noexercise") {
            this.noexercise = false;
        } else if (item === "homework") {
            this.homework = false;
        } else if (item === "applause") {
            this.applause = false;
        } else if (item === "absence") {
            this.absence = false;
        } else if (item === "lateness") {
            this.lateness = false;
        } else if (item === "diciplinary") {
            this.diciplinary = false;
        } else if (item === "fight") {
            this.fight = false;
        } else if (item === "outest") {
            this.outest = false;
        } else if (item === "exam") {
            this.exam = false;
        } else if (item === "dexam") {
            this.dexam = false;
        } else if (item === "vote") {
            this.vote = false;
        }
    }
}
