import { ExamSubmitAnswerResult } from "./exam-submit-answer-result.model";

export class ExamInfo extends ExamSubmitAnswerResult{
    examId: string = "";
    answerId: number = 0;
    type: string = "";
    title: string = "";
    questions: Array<any> = [];
    options: Array<any> = [];
    questionFile: string = "";
    questionFileType: string = "";
    answerFile: string = "";
    comment: string = "";
    status: string = "";
    start: string = "";
    time: number = 0;
    spanedTime: number = 0;
    timeToAnswer: number = 0;
    answernotrequired: boolean = false;
    hideQuestionDownload: boolean = false; 
    startTime: any;
    clientTime: any;
    lastRecordedTime: any;
    answerimage1: any;
    answerimage2: any;
    answerimage3: any;
    answerimage4: any;
    answerimage5: any;
    answerimage6: any;
    answerimage7: any;
    answerimage8: any;
}
