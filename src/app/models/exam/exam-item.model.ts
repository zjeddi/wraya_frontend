export class ExamItem {
    id: string = "";
    date: string = "";
    title: string = "";
    status: string = "";
    answers: string = "";
    grade: string = "";
    start: string = "";
    end: string = "";
    penalty: boolean = false;
    writeTime: number = 0;

    public linkTitle(examType: string): string {
        if (this.status === "ACTIVE")
        {
            return (examType === "Homework") ? "ارسال پاسخ" : "شروع";
        }
        else if (this.status === "PASSED") return "غيرفعال";
        else if (this.status === "BEEN_ANSWERED") return "مشاهده";
        else if (this.status === "AVAILABLE_ANSWER") return "مشاهده";

        return "";
    }
}
