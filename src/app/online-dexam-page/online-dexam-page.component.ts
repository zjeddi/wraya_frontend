import { ConstantService } from './../services/constant.service';
import { UtilService } from './../services/util.service';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateService } from '../services/date.service';
import { WebService } from '../services/web.service';
import { ExamInfo } from '../models/exam/exam-info.model';

@Component({
  selector: 'app-online-dexam-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './online-dexam-page.component.html',
  styleUrl: './online-dexam-page.component.css'
})

export class OnlineDexamPageComponent {
  introduce: boolean = false;
  warningBox: boolean = false;
  confirmBox: boolean = false;
  warning: string = "";
  warningType: string = "";
  disableOptions: boolean = false;
  disableSubmit: boolean = false;
  showQuestionPanel: boolean = false;
  exam:ExamInfo = new ExamInfo();

  constructor(private dateService: DateService,
    private constantService: ConstantService, 
    private webService: WebService
    ) {  }

  startExam() {
    throw new Error('Method not implemented.');
  }  

  closeConfirmBox() {
    this.confirmBox = false;
  }

  closeWarningBox() {
    this.warningBox = false;
  }

  /*submitAnswers() {
    this.confirmBox = false;
    this.warningBox = true;
    this.disableOptionsPanel();
    $timeout.cancel(this.exam.timerobj);

    this.warning = "لطفا منتظر بمانيد.";
    this.warningType = "waiting";

    $http({
        method: "POST",
        url: this.UtilService.getUrl("Ajax", "Function=SubmitDExamAnswers", "wt=" + this.exam.wt, "", "", "", ""),
        headers: { "Content-Type": "multipart/mixed", "wt": this.exam.wt },
        transformRequest: function (data) {
            try {
                var formData = new FormData();

                formData.append("examId", this.exam.ID);
                formData.append("startTime", this.exam.startTime);

                var htm = "<html ng-app='app'><head><meta http-equiv='Content-Type' content='text/html;charset=UTF-8'/><meta http-equiv='Cache-Control' content='no-cache,no-store,must-revalidate'/><meta http-equiv='Pragma' content='no-cache'/><meta http-equiv='Expires' content='Mon, 22 Jul 2002 11:12:01 GMT'/>";
                htm += "<style>body{direction:rtl}.FinalWrapper{page-break-after:always;padding:10px;text-align:center}.ExamTitle{text-align:center;font-weight:700;font-size:larger}.SName{text-align:center;margin:20px auto}.GradeBox{color:#aa0606;text-align:center;font-weight:700;font-size:larger;text-decoration:underline;margin-bottom:20px}.ReplyImage{max-width:100%}.NoResponseContainer{color:red;font-weight:700;font-size:large;text-align:center}.Wrapper{width:1100px;margin:auto;page-break-after:always;padding:10px}.ReplyContainer{position:relative}.ReplyCanvas{max-width:100%;position:absolute;right:0;top:0}.ReplyContainer .Icon{vertical-align:top;width:42px;height:42px;margin-right:5px;cursor:pointer}.Controls{width:1000px;margin:10px auto}.Controls select{font-weight:700;width:130px;height:30px;border-radius:7px}.Controls .CorrectBtn{font-weight:700;width:130px;height:30px;margin:0 10px;border-radius:7px;cursor:pointer;background-color:#8fbc8f}.Controls .UpdateGradeBtn{font-weight:700;width:130px;height:30px;margin:0 10px;border-radius:7px;cursor:pointer;background-color:#a99132}.Controls .NewGradeBtn{font-weight:700;width:130px;height:30px;margin:0 10px;border-radius:7px;cursor:pointer;color:#fff;background-color:#705e20}.AlertBox{text-align:center;font-size:large;font-weight:700;padding:50px}.Loading{background-image:url(data:image/gif;base64,R0lGODlh8ABAAfIHALa2tmNjY8XFxdbW1oyMjO/v7+bm5v///yH/C05FVFNDQVBFMi4wAwEAAAAh/wtYTVAgRGF0YVhNUDw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMC1jMDYwIDYxLjEzNDc3NywgMjAxMC8wMi8xMi0xNzozMjowMCAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNSBXaW5kb3dzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjY0QTk5QUJDNTA1RDExRTA4NTIwQzAwMjQyRkFEMkEyIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjY0QTk5QUJENTA1RDExRTA4NTIwQzAwMjQyRkFEMkEyIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6NjRBOTlBQkE1MDVEMTFFMDg1MjBDMDAyNDJGQUQyQTIiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6NjRBOTlBQkI1MDVEMTFFMDg1MjBDMDAyNDJGQUQyQTIiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4B//79/Pv6+fj39vX08/Lx8O/u7ezr6uno5+bl5OPi4eDf3t3c29rZ2NfW1dTT0tHQz87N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);background-position:center;width:100px;height:100px;margin:20px auto}.ReplyContainer .DelIcon{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAqCAMAAADyHTlpAAAAgVBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABtFS1lAAAAKnRSTlMAsvzGTVJ5RAjv6+TXf0gYczRsWSRiLSkR8/Lep4VuKCAP0MCwnp0+DQKecN+jAAABN0lEQVQ4y6WV6XaDIBCFDQlR1LhUs7bZupf3f8AyoQ5jRwI9vb+4536yzMAx+ZeW8ehsHo/qeTyKbBhFNozGsrsXHcVWzwK4MHtCLsBeFFIBdq1/S/raaeN8/Tn7Iau7c6rWFguUesj+lj65uuqPIWouY1RBeiQtaJHUakQ2dk6HtjQ5UVTAPkljN5jkJhGElHZJRLcu2kK0cL40tkD32tMFH01WOquNOnQZjnBFdDU4C3BlENaDS8nWuRZGu8E8QEMjXzOeKqDoWcN7TY2uf68A1hXF68q7heLdol9u/BdZ0pvlrUEBR2YP620KXZmgSaj2wC6n2YMzeC31+yTbs46Bcnq2Vq2SSR31TUWX2cp3cCDH8nmH51HBwM+e9ww9nL23UYxQce9f8yVLREuZhFTD67jWPPgGapE20LIipqYAAAAASUVORK5CYII=)}.ReplyContainer .ClearIcon{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAqCAMAAADyHTlpAAAAt1BMVEX///8wMDAtLS35+fn7+/uNjY2UlJQ3Nzff39+wsLDExMTPz89ISEgrKyvs7Oyzs7MpKSnX19fQ0NA0NDQyMjLw8PDu7u7c3Nx0dHRFRUVCQkI+Pj65ubmEhIRubm5VVVVNTU3i4uLMzMy1tbWampqXl5eRkZF8fHxkZGReXl5SUlJMTExAQEA7Ozv09PTy8vLm5ubZ2dnIyMidnZ13d3dpaWno6Oje3t7T09O/v7+mpqZZWVmIiIik03PiAAABwElEQVQ4y63U6Y6iQBiF4XO+KqRdCrBBRdS23ZdxX3qd+7+uQU3rGMvIJPP+fnKgQgX8x7TKTLv5zHSc6KuHrJ4srZD2RvnCpSYDsWQ8ABOStbPc0MSOpb4GtsIRw+4Pnco77FViCcv6RWTfwSHlluxwtYvIMqBbpHxXjvTVTpd+YkysUTCcdYEztffp8rtDtjQeUnghXY6AH/oL93siGzobRYs9ZKRL0VkpfHgsWo5l7Zk5nNpvM9CbvsY5jUpH4arimSqNU/qFASc5Y9y1laoJ2TrJMdvemGzEUtI2OuI8ZO+0WVLY0a2iLcpGmWgvnBxlW2Eo9QrygX2VJSi3DRw3c5ynUkjnPtUxXxUG0qjCD7h1jXePTvecKjhM0k0T1jCMPu5Rsq7QP5yoZ6SGchQs79JpKk8ncmv4IJuwUz1PN+Ec3lOYbobkyE4v36sZRKmM5HeJZTs9t3PX6ab0UKD/gOoF1pFpwmvw3XKz/AIupU+nD2/OwcNL2HEllTPm8JBuAh/VBvt4TKHgJXSQhaI64wC4rhgN7HJ4+yuQ7q1c1OlAbwp/9xlLXd3SWjAEmrxOkjdYWgBQfv6qZ41/7Q+JMCGecGJoHgAAAABJRU5ErkJggg==)}@media print{.noprint{display:none}}</style>";
                htm += "<script src='" + this.ConstantService.resourceUri() + "/Scripts/V2_0/angular-data_v1.js'></script>";
                htm += "<script>var app=angular.module('app',[]);app.directive('drawing',function(){return{restrict:'A',link:function(e,t){var n,o,a,r,i,d,s,c=t[0].getContext('2d'),m=!1,l=!1;function g(e){c.beginPath();var n=document.getElementById('pen').value.split('_');if(s=n[0],c.strokeStyle='#'+n[1],c.lineWidth=parseInt(n[2]),e){var o=t[0].getBoundingClientRect();i=o.x+window.scrollX,d=o.y+window.scrollY}}function u(e,t,n,o){c.moveTo(e,t),c.lineTo(n,o),'pen'===s?c.stroke():'eraser'===s&&c.clearRect(n-c.lineWidth,o-c.lineWidth,2*c.lineWidth,2*c.lineWidth)}t.bind('mousedown',function(e){n=e.offsetX,o=e.offsetY,m=!0,g(!1)}),t.bind('touchstart',function(e){a=parseInt(e.touches[0].pageX)-i,r=parseInt(e.touches[0].pageY)-d,l=!0,g(!0)}),t.bind('mousemove',function(e){if(m){var t=e.offsetX,a=e.offsetY;u(n,o,t,a),n=t,o=a}}),t.bind('touchmove',function(e){if(l){e.preventDefault();var t=parseInt(e.touches[0].pageX)-i,n=parseInt(e.touches[0].pageY)-d;u(a,r,t,n),a=t,r=n}}),t.bind('mouseup',function(e){m=!1}),t.bind('touchend',function(e){l=!1})}}}),app.controller('ctrl',['$scope','$http',function(e,t){e.info={murl:'',ws:'',wt:'',admin:!1,submitted:!1,message:'',messageColor:'',warning:!1,grade:'',eid:'',etype:'',aid:'',errormsg:'متاسفانه مشکلی رخ داد. لطفا دوباره تلاش کنيد'};const n=new URLSearchParams(window.location.search);if(void 0!==n.get('murl')&&null!==n.get('murl')){e.info.murl=window.atob(decodeURIComponent(n.get('murl'))),e.info.ws=decodeURIComponent(n.get('ws')),e.info.wt=decodeURIComponent(n.get('wt')),e.info.grade=decodeURIComponent(n.get('g')),e.info.eid=decodeURIComponent(n.get('eid')),e.info.etype=decodeURIComponent(n.get('etype')),e.info.aid=decodeURIComponent(n.get('aid')),document.getElementById('controls').style.display='inherit',''!==e.info.grade&&void 0!==e.info.grade&&(document.getElementById('gradeBtn').value='تغيير نمره',document.getElementById('gradeBtn').className='UpdateGradeBtn',document.getElementById('gradeBox').style.display='inherit',document.getElementById('gradeBox').innerHTML='نمره : '+e.info.grade);for(var o=document.getElementsByClassName('Icon'),a=0;a<o.length;a++)o[a].style.display='inline-block';e.info.admin=!0}else document.getElementById('pen').value='0_0_0';e.copyCanvas=function(e,t,n,o,a,r){t.getContext('2d').drawImage(e,n,o,a,r,0,0,a,r)},e.cropCanvas=function(t,n,o,a,r){var i=document.createElement('canvas');return i.width=a,i.height=r,e.copyCanvas(t,i,n,o,a,r),i},e.rotate=function(t){try{var n=document.getElementById('img'+t),o=n.width,a=n.height,r=Math.PI/2,i=2e3,d=document.createElement('canvas'),s=d.getContext('2d');d.width=i,d.height=i,s.translate(1e3,1e3),s.rotate(r),s.drawImage(n,-1e3,-1e3),s.translate(0,0);var c=e.cropCanvas(d,2e3-a,0,a,o);d.remove(),n.width=a,n.height=o,n.src=c.toDataURL(),c.remove();var m=document.getElementById('img_canvas'+t),l=document.createElement('canvas'),g=l.getContext('2d');l.width=i,l.height=i,g.translate(1e3,1e3),g.rotate(r),g.drawImage(m,-1e3,-1e3),g.translate(0,0);var u=e.cropCanvas(l,2e3-a,0,a,o);l.remove(),m.getContext('2d').clearRect(0,0,o,a),m.width=a,m.height=o,e.copyCanvas(u,m,0,0,a,o),u.remove();var f=document.getElementById('img_container'+t);f.width=a,f.height=o}catch(t){alert(e.info.errormsg)}},e.clear=function(e){var t=document.getElementById('img_canvas'+e),n=t.width,o=t.height;t.getContext('2d').clearRect(0,0,n,o)},e.isValidHtm=function(e){var t=e.includes('<html'),n=e.includes('<head>'),o=e.includes('</head>'),a=e.includes('<body'),r=e.endsWith('</body></html>');return t&&n&&o&&a&&r},e.finalizeCorrection=function(){if(confirm('آيا اطمينان داريد؟')){try{e.info.submitted=!0,e.info.warning=!0;for(var n=document.getElementsByClassName('Icon'),o=n.length-1;o>=0;o--){var a=n[o];a.parentNode.removeChild(a)}var r=document.getElementById('controls');r.parentNode.removeChild(r);for(var i=document.getElementsByClassName('Wrapper'),d=i.length-1;d>=0;d--){i[d].className='FinalWrapper'}for(var s=document.getElementsByClassName('ReplyContainer'),c=0;c<s.length;c++){var m=s[c];m.removeAttribute('width'),m.removeAttribute('height')}for(var l=document.head.outerHTML+document.body.outerHTML,g=document.getElementsByTagName('canvas'),u=0;u<g.length;u++){var f=g[u],p=f.id,h=p.replace('img_canvas','img'),v=document.getElementById(h),w=document.createElement('canvas');w.width=f.width,w.height=f.height;var y=w.getContext('2d');y.drawImage(v,0,0),y.globalCompositeOperation='source-over',y.drawImage(f,0,0);var I='<img class=\"'+v.className+'\" id =\"'+h+'\" src=\"'+w.toDataURL('image/jpeg',.7)+'\" />';w.remove();var C=document.getElementById(p).outerHTML;l=(l=l.replace(C,'')).replace(v.outerHTML,I)}var B=l.indexOf('script'),E=l.lastIndexOf('script'),x=l.slice(0,B-1),b=l.slice(E+7);if(B=(l=x+b).indexOf('.Wrapper'),E=l.indexOf('@media print'),x=l.slice(0,B),b=l.slice(E),B=(l=x+b).lastIndexOf('<div class='),E=l.lastIndexOf('</div>'),x=l.slice(0,B-1),b=l.slice(E+6),l='<html>'+x+b+'</html>',!e.isValidHtm(l))throw'error'}catch(t){return e.info.warning=!1,e.info.message=e.info.errormsg,void(e.info.messageColor='red')}t({method:'POST',url:e.info.murl+'Ajax.aspx?Lang=F&function=correctDExam&ws='+e.info.ws+'&wt='+e.info.wt,headers:{'Content-Type':'multipart/mixed'},transformRequest:function(e){var t=new FormData;t.append('htm',window.btoa(unescape(encodeURIComponent(l))));var n=window.location.href,o=n.indexOf('/Exam/');return o=(n=n.slice(o+6)).indexOf('?'),n=n.slice(0,o),t.append('answerFile',n),t}}).then(function(t){t.data.includes('<success>1</success>')?(e.info.warning=!1,e.info.message='اطلاعات تصحيح آزمون با موفقيت ارسال شد',e.info.messageColor='green'):(e.info.warning=!1,e.info.message=e.info.errormsg,e.info.messageColor='red')}).catch(function(t){e.info.warning=!1,e.info.message=e.info.errormsg,e.info.messageColor='red'})}},e.grade=function(){var n=prompt('نمره را وارد نماييد',e.info.grade);if(''!==n&&null!=n){if(n.length>20)return void alert('نمره وارد شده بيشتر از بيست حرف است!');var o=e.info.murl+'Ajax.aspx?Lang=F&function=gradeExamAnswer&ws='+e.info.ws+'&wt='+e.info.wt+'&eid='+e.info.eid+'&id='+e.info.aid+'&grade='+n;t.get(o).then(function(t){t.data.includes('<success>1</success>')?(e.info.grade=n,document.getElementById('gradeBox').style.display='inherit',document.getElementById('gradeBox').innerHTML='نمره : '+n,alert('تغيير نمره با موفقيت انجام شد')):alert(e.info.errormsg)}).catch(function(t){alert(e.info.errormsg)})}}}]);</script>";
                htm += "</head>";
                htm += "<body ng-controller='ctrl'><div ng-show='!info.submitted'><header><div class='ExamTitle'>" + this.exam.Title + "</div><div class='SName'>" + Session.getFullName() + "</div><div class='GradeBox' id='gradeBox' style='display:none'></div></header><hr/><div>";
                htm += "<div class='Controls noprint' id='controls' style='display:none'><select name='pen' id='pen'><option value='pen_f00_2'>قلم قرمز نازک</option><option value='pen_f00_5'>قلم قرمز درشت</option><option value='pen_00f_2'>قلم آبی نازک</option><option value='pen_00f_5'>قلم آبی درشت</option><option value='pen_0f0_2'>قلم سبز نازک</option><option value='pen_0f0_5'>قلم سبز درشت</option><option value='pen_ff0_2'>قلم زرد نازک</option><option value='pen_ff0_5'>قلم زرد درشت</option><option value='pen_fff_2'>قلم سفيد نازک</option><option value='pen_fff_5'>قلم سفيد درشت</option><option value='pen_000_2'>قلم سياه نازک</option><option value='pen_000_5'>قلم سياه درشت</option><option value='eraser_000_8'>پاک کن نازک</option><option value='eraser_000_20'>پاک کن درشت</option><option value='0_0_0'>غيرفعال</option></select><input id='correctBtn' class='CorrectBtn' type='button' value='اتمام تصحيح' ng-click='finalizeCorrection()' /><input id='gradeBtn' class='NewGradeBtn' type='button' value='ارسال نمره' ng-click='grade()' /></div>";
                var hasAnswer = false;
                if (this.exam.answerimage1.compressed.dataURL) {
                    var w1 = document.getElementById("uploadedimage1").naturalWidth;
                    var h1 = document.getElementById("uploadedimage1").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container1' width='" + (w1 + 100) + "' height='" + h1 + "'><img class='ReplyImage' id='img1' src='" + $scope.TExam.answerimage1.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas1' width='" + w1 + "' height='" + h1 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(1)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(1)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage2.compressed.dataURL) {
                    var w2 = document.getElementById("uploadedimage2").naturalWidth;
                    var h2 = document.getElementById("uploadedimage2").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container2' width='" + (w2 + 100) + "' height='" + h2 + "'><img class='ReplyImage' id='img2' src='" + $scope.TExam.answerimage2.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas2' width='" + w2 + "' height='" + h2 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(2)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(2)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage3.compressed.dataURL) {
                    var w3 = document.getElementById("uploadedimage3").naturalWidth;
                    var h3 = document.getElementById("uploadedimage3").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container3' width='" + (w3 + 100) + "' height='" + h3 + "'><img class='ReplyImage' id='img3' src='" + $scope.TExam.answerimage3.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas3' width='" + w3 + "' height='" + h3 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(3)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(3)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage4.compressed.dataURL) {
                    var w4 = document.getElementById("uploadedimage4").naturalWidth;
                    var h4 = document.getElementById("uploadedimage4").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container4' width='" + (w4 + 100) + "' height='" + h4 + "'><img class='ReplyImage' id='img4' src='" + $scope.TExam.answerimage4.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas4' width='" + w4 + "' height='" + h4 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(4)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(4)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage5.compressed.dataURL) {
                    var w5 = document.getElementById("uploadedimage5").naturalWidth;
                    var h5 = document.getElementById("uploadedimage5").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container5' width='" + (w5 + 100) + "' height='" + h5 + "'><img class='ReplyImage' id='img5' src='" + $scope.TExam.answerimage5.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas5' width='" + w5 + "' height='" + h5 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(5)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(5)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage6.compressed.dataURL) {
                    var w6 = document.getElementById("uploadedimage6").naturalWidth;
                    var h6 = document.getElementById("uploadedimage6").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container6' width='" + (w6 + 100) + "' height='" + h6 + "'><img class='ReplyImage' id='img6' src='" + $scope.TExam.answerimage6.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas6' width='" + w6 + "' height='" + h6 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(6)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(6)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage7.compressed.dataURL) {
                    var w7 = document.getElementById("uploadedimage7").naturalWidth;
                    var h7 = document.getElementById("uploadedimage7").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container7' width='" + (w7 + 100) + "' height='" + h7 + "'><img class='ReplyImage' id='img7' src='" + $scope.TExam.answerimage7.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas7' width='" + w7 + "' height='" + h7 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(7)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(7)'></span></div></div>";
                    hasAnswer = true;
                }
                if (this.exam.answerimage8.compressed.dataURL) {
                    var w8 = document.getElementById("uploadedimage8").naturalWidth;
                    var h8 = document.getElementById("uploadedimage8").naturalHeight;
                    htm += "<div class='Wrapper'><div class='ReplyContainer' id='img_container8' width='" + (w8 + 100) + "' height='" + h8 + "'><img class='ReplyImage' id='img8' src='" + $scope.TExam.answerimage8.compressed.dataURL + "' /><canvas class='ReplyCanvas' id='img_canvas8' width='" + w8 + "' height='" + h8 + "' drawing></canvas><span style='display:none' class='Icon ClearIcon' ng-click='clear(8)'></span><span style='display:none' class='Icon DelIcon' ng-click='rotate(8)'></span></div></div>";
                    hasAnswer = true;
                }

                if (!hasAnswer) {
                    htm += "<div class='NoResponseContainer'>به هيچ سوالی، پاسخی داده نشده است</div>";
                }

                htm += "</div></div>";
                htm += "<div class='AlertBox' ng-show='info.submitted'><p style='color:{{info.messageColor}}'>{{info.message}}</p><div ng-if='info.warning' class='Loading'>&nbsp;</div></div>";
                htm += "</body></html>";

                formData.append("answer", htm);

                return formData;
            } catch (err) {
                throw "error";
            }
        }
    }).
        then(function (response) {
            var pdata = response.data.entity;

            if (pdata.error) {
                this.confirmBox = false;
                this.warningBox = true;
                this.warningType = "danger";
                this.warning = pdata.error;
                return;
            } else {
                $scope.TExam.warning = "پاسخهای شما با موفقيت ارسال شدند";
                $scope.TExam.warningType = "success";
            }
        }).
        catch(function (response) {
            this.confirmBox = false;
            this.warningBox = false;
            this.warningType = "danger";
            this.UtilService.processErrorResponse(response, true);
        });
};

openConfirmBox() {
    var hasAnswer = false;
    if (this.exam.answerimage1.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage2.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage3.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage4.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage5.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage6.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage7.compressed.dataURL) {
        hasAnswer = true;
    }
    if (this.exam.answerimage8.compressed.dataURL) {
        hasAnswer = true;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (!hasAnswer && !this.disableOptions) {
        this.confirmBox = false;
        this.warningBox = true;
        this.warning = "ابتدا پاسخها را وارد نماييد";
        return;
    }

    this.confirmBox = true;
};

showUserAnswers() {
    $uibModal.open({ animation: true, templateUrl: "Directive/OnlineDExamUserAnswer.htm", size: "lg", controller: "OnlineDExamUserAnswerController", resolve: { "answerinfo": function () { return { examId: this.exam.eid, answers: this.exam.Answers, grade: this.exam.Grade }; } } });
};

showQuestions() {
    this.showQuestionPanel = true;
};

showExamAnswers() {
    $uibModal.open({ animation: true, templateUrl: "Directive/OnlineDExamAnswer.htm", size: "lg", controller: "OnlineDExamAnswerController", resolve: { "answerinfo": function () { return { answers: this.exam.answerFileLink }; } } });
};

deleteAnswerImage(index: string) {
    if (index === '1') {
        this.exam.answerimage1 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '2') {
      this.exam.answerimage2 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '3') {
      this.exam.answerimage3 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '4') {
      this.exam.answerimage4 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '5') {
      this.exam.answerimage5 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '6') {
      this.exam.answerimage6 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '7') {
      this.exam.answerimage7 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    } else if (index === '8') {
      this.exam.answerimage8 = { file: null, url: "", dataURL: "", compressed: { file: null, dataURL: "" }, thumbnail: { file: null, dataURL: "" } };
    }

    document.getElementById("answerFile" + index).value = "";
}

disableOptionsPanel() {
    this.disableOptions = true;
    this.disableSubmit = true;
};


startCounter() {
    let ctime = Date.now();
    if (ctime < this.exam.lastRecordedTime) {
        $timeout.cancel($scope.TExam.timerobj);
        this.disableOptions = true;
        this.confirmBox = false;
        this.warningBox = true;
        this.warning = "زمان سيستم شما تغيير کرده است. به همين دليل شما بايد پاسخها را ارسال کنيد";
    } else {
        this.exam.lastRecordedTime = ctime;
        let elapsed = (ctime - this.exam.clientTime) / 1000;
        let seconds = parseInt(this.exam.time) - elapsed;
        let continueCount = true;
        if (seconds < 0) {
            continueCount = false;
            seconds = 0;
        }
        try {
            this.exam.progress = parseInt(seconds * 100 / this.exam.timeToAnswer);
            this.exam.reminderSpan = this.dateService.adornTime(seconds);

            if (this.disableSubmit) {
                return;
            }

            if (continueCount) {
                this.exam.spanedTime = parseInt(this.exam.spanedTime) + 1;
                this.exam.timerobj = $timeout(function () { this.startCounter(); }, 1000);
            } else {
                $timeout.cancel(this.exam.timerobj);
                this.disableOptions = true;
                this.confirmBox = false;
                this.warningBox = true;
                this.warning = "وقت شما به اتمام رسيده است. لطفا پاسخها را ارسال کنيد";
            }
        } catch (e) {
            this.exam.timerobj = $timeout(function () { this.startCounter(); }, 1000);
        }
    }
  }*/
}
