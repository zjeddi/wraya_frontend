import { ExamSubmitAnswerResult } from "./exam-submit-answer-result.model";

export class ExamInfo extends ExamSubmitAnswerResult{
    examId: string = "";
    answerId: number = 0;
    type: string = "";
    title: string = "";
    questions: number = 0;
    options: number = 0;
    questionFile: string = "";
    questionFileType: string = "";
    answerFile: string = "";
    comment: string = "";
    status: string = "";
    start: string = "";
    ttime: number = 0;
    answerimage1: any;
    answerimage2: any;
    answerimage3: any;
    answerimage4: any;
    answerimage5: any;
    answerimage6: any;
    answerimage7: any;
    answerimage8: any;
    
}
