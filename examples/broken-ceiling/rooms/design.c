// Fluid model of rooms with k random tries each. Searches room sizes and tries for a given 1/d.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{int R;double f[24];int k[24];}D;
static double ipow(double x,int k){double r=1;while(k){if(k&1)r*=x;x*=x;k>>=1;}return r;}
static void ev(const D*d,double del,double*avg,double*late,double*leak){double x[24]={0},t=0,end=1-del,c=0,lk=0,pr=0;
 while(t<end-1e-15){double e=1-t,dt=fmin(fmin(.004,.25*sqrt(del)),(del<3e-5?.01:.02)*e);if(t+dt>end)dt=end-t;
  double a=1;pr=0;for(int i=0;i<d->R;i++){double p=ipow(x[i],d->k[i]);double s=x[i]<1-1e-12?(1-p)/(1-x[i]):d->k[i];pr+=a*s;
    // midpoint
    double xm=fmin(1,x[i]+.5*dt*a*(1-p)/d->f[i]);double pm=ipow(xm,d->k[i]);x[i]=fmin(1,x[i]+dt*a*(1-pm)/d->f[i]);a*=pm;}
  c+=pr*dt;lk+=a*dt;t+=dt;}
 *avg=c/end;*late=pr;*leak=lk;}
static double U(void){return drand48();}
static double G(void){return sqrt(-2*log(U()+1e-300))*cos(6.283185307*U());}
int main(int ac,char**av){double inv=atof(av[1]),wt=atof(av[2]),lm=atof(av[3]);long it=atol(av[4]);srand48(atoi(av[5]));double del=1/inv,L=log2(inv);D best;double bj=1e300;
 for(int rs=0;rs<6;rs++){D c;c.R=3+rs*2;double r=pow(del*2,1.0/c.R),s=0;for(int i=0;i<c.R;i++){c.f[i]=pow(r,i);c.k[i]=12;}double cj=1e300,T=.05;
  for(long n=0;n<it;n++){D q=c;if(n){int m=1+(int)(U()*2);while(m--){int i=(int)(U()*q.R);double u=U();if(u<.45)q.f[i]*=exp(G()*.2);else if(u<.9){q.k[i]+=(U()<.5?-1:1)*(1+(int)(U()*3));if(q.k[i]<1)q.k[i]=1;if(q.k[i]>200)q.k[i]=200;}else if(u<.95&&q.R<12){for(int j=q.R;j>i;j--){q.f[j]=q.f[j-1];q.k[j]=q.k[j-1];}q.R++;q.f[i]*=.7;q.f[i+1]*=.3;}else if(q.R>2){for(int j=i;j<q.R-1;j++){q.f[j]=q.f[j+1];q.k[j]=q.k[j+1];}q.R--;}}}
   s=0;for(int i=0;i<q.R;i++)s+=q.f[i];for(int i=0;i<q.R;i++)q.f[i]/=s;
   double mn=0;for(int i=0;i<q.R;i++)if(q.f[i]<.15*del)mn+=log(.15*del/q.f[i]);double a,l,k;ev(&q,del,&a,&l,&k);double j=2*mn+log(a/log(inv))+wt*log(l/(L*L))+ (k>lm*del?3*log(k/(lm*del)):0);
   T=.05*(1-(double)n/it)+1e-5;if(j<cj||U()<exp((cj-j)/T)){c=q;cj=j;}if(j<bj){bj=j;best=q;}}}
 double a,l,k;ev(&best,del,&a,&l,&k);printf("{\"inv\":%g,\"avg\":%.4f,\"late\":%.2f,\"leak_over_d\":%.2e,\"f\":[",inv,a,l,k/del);for(int i=0;i<best.R;i++)printf("%s%.10g",i?",":"",best.f[i]);printf("],\"k\":[");for(int i=0;i<best.R;i++)printf("%s%d",i?",":"",best.k[i]);puts("]}");}
