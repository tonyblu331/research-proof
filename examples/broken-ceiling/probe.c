// Expected probes to insert the item that takes load from 1-2d to 1-d, greedy open addressing, no reordering.
// uniform probing (Yao's conjectured optimum shape) vs funnel hashing (Farach-Colton, Krapivin, Kuszmaul 2025).
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <math.h>
static uint64_t s[2];
static inline uint64_t rot(uint64_t x,int k){return (x<<k)|(x>>(64-k));}
static inline uint64_t rnd(void){uint64_t a=s[0],b=s[1],r=a+b;b^=a;s[0]=rot(a,24)^b^(b<<16);s[1]=rot(b,37);return r;}
static inline uint64_t below(uint64_t n){return (uint64_t)(((__uint128_t)rnd()*n)>>64);}
typedef struct{double mean,last;uint64_t fail;}R;
static R uniform(uint8_t*t,uint64_t n,uint64_t m,uint64_t w){memset(t,0,n);double sum=0,l=0;
  for(uint64_t i=0;i<m;i++){uint64_t p=1,x;while(t[x=below(n)])p++;t[x]=1;sum+=p;if(i>=m-w)l+=p;}
  return (R){sum/m,l/w,0};}
static R funnel(uint8_t*t,uint64_t n,uint64_t m,uint64_t w,double d,int cheap){memset(t,0,n);
  int A=(int)ceil(4*log2(1/d)+10),B=(int)ceil(2*log2(1/d));
  uint64_t sp=(uint64_t)(0.625*d*n),main_=n-sp;uint64_t off[256],bk[256];double g=0,q=1;for(int i=0;i<A;i++){g+=q;q*=.75;}
  uint64_t o=0;q=1;for(int i=0;i<A;i++){bk[i]=(uint64_t)(main_*q/g)/B;off[i]=o;o+=bk[i]*B;q*=.75;}
  uint64_t so=o,sn=n-o,half=sn/2;int lim=(int)ceil(log2(log2((double)n)));int C=2*lim;uint64_t cb=(sn-half)/C;
  double sum=0,l=0;uint64_t fail=0;
  for(uint64_t i=0;i<m;i++){uint64_t p=0;int done=0;
    for(int j=0;j<cheap&&!done;j++){p++;uint64_t x=below(so);if(!t[x]){t[x]=1;done=1;}}
    for(int a=0;a<A&&!done;a++){if(!bk[a])continue;uint8_t*b=t+off[a]+below(bk[a])*B;for(int j=0;j<B;j++){p++;if(!b[j]){b[j]=1;done=1;break;}}}
    for(int j=0;j<lim&&!done;j++){p++;uint64_t x=so+below(half);if(!t[x]){t[x]=1;done=1;}}
    if(!done){uint8_t*x=t+so+half+below(cb)*C,*y=t+so+half+below(cb)*C;for(int j=0;j<C&&!done;j++){p++;if(!x[j]){x[j]=1;done=1;break;}p++;if(!y[j]){y[j]=1;done=1;}}}
    if(!done)fail++;
    sum+=p;if(i>=m-w)l+=p;}
  return (R){sum/m,l/w,fail};}
int main(int c,char**v){uint64_t n=1ull<<atoi(v[1]);int reps=atoi(v[2]);uint8_t*t=malloc(n);int ch[]={0,2,4,8,16};
  puts("shape,inv_delta,late_mean,late_min,late_max,all_mean,failed");
  for(int k=4;k<=12;k+=c>3?atoi(v[3]):1){double d=1.0/(1<<k);uint64_t m=n-(uint64_t)(d*n),w=(uint64_t)(d*n/8);if(!w)w=1;
   for(int q=-1;q<5;q++){double a=0,e=0,lo=1e18,hi=0;uint64_t x=0;
    for(int r=0;r<reps;r++){s[0]=0x9E3779B97F4A7C15ull*(r+1);s[1]=0xD1B54A32D192ED03ull^(k*7919+r);for(int j=0;j<20;j++)rnd();
      R u=q<0?uniform(t,n,m,w):funnel(t,n,m,w,d,ch[q]);a+=u.last;e+=u.mean;x+=u.fail;if(u.last<lo)lo=u.last;if(u.last>hi)hi=u.last;}
    char nm[32];if(q<0)strcpy(nm,"uniform");else sprintf(nm,"funnel+%d",ch[q]);
    printf("%s,%d,%.1f,%.1f,%.1f,%.2f,%llu\n",nm,1<<k,a/reps,lo,hi,e/reps,(unsigned long long)x);fflush(stdout);}}
}
