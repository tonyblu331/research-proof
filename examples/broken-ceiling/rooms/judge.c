// Judge: greedy open addressing, no reordering. A candidate is DATA: a list of stages that yields a slot order.
// It never sees the table, so it cannot peek, move items or drop them. Unplaced items fall back to random
// probing of the whole table and pay for every probe.
// stdin line: name|weight:start,len,kind,count;...|weight:...   (fractions of n; kinds u=random slot, b=scan one bucket, c=two buckets, alternating)
// args: log2n inv_delta seeds seedbase
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
static uint64_t s0,s1;
static inline uint64_t rot(uint64_t x,int k){return (x<<k)|(x>>(64-k));}
static inline uint64_t rnd(void){uint64_t a=s0,b=s1,r=a+b;b^=a;s0=rot(a,24)^b^(b<<16);s1=rot(b,37);return r;}
static inline uint64_t below(uint64_t n){return (uint64_t)(((__uint128_t)rnd()*n)>>64);}
static uint64_t mix(uint64_t z){z+=0x9E3779B97F4A7C15ull;z=(z^(z>>30))*0xBF58476D1CE4E5B9ull;z=(z^(z>>27))*0x94D049BB133111EBull;return z^(z>>31);}
typedef struct{uint64_t at,len;char k;int c;}St;
typedef struct{double w;int n;St s[128];}Cl;
int main(int ac,char**av){uint64_t n=1ull<<atoi(av[1]),inv=strtoull(av[2],0,10);int seeds=atoi(av[3]);uint64_t base=strtoull(av[4],0,10);
 uint64_t m=n-n/inv,w=n/inv/8;if(!w)w=1;uint8_t*t=malloc(n);char*line=malloc(1<<16);static Cl cl[16];
 while(fgets(line,1<<16,stdin)){line[strcspn(line,"\n")]=0;char*sv,*name=strtok_r(line,"|",&sv),*p;int nc=0,bad=0;double tw=0;
  while((p=strtok_r(0,"|",&sv))&&nc<16){Cl*c=&cl[nc++];char*q=strchr(p,':');if(!q){bad=1;break;}c->w=atof(p);tw+=c->w;c->n=0;char*sv2,*st=strtok_r(q+1,";",&sv2);
   for(;st;st=strtok_r(0,";",&sv2)){double a,l;char k;int ct;if(sscanf(st,"%lf,%lf,%c,%d",&a,&l,&k,&ct)!=4||a<0||l<=0||a+l>1.0000001||ct<1||c->n>=128||!strchr("ubc",k)){bad=1;break;}
    St x={(uint64_t)(a*n),(uint64_t)(l*n),k,ct};if(x.at+x.len>n)x.len=n-x.at;if(x.len>=(k=='u'?1u:(uint64_t)ct))c->s[c->n++]=x;}}
  if(bad||!nc){printf("%s INVALID\n",name);continue;}
  double all=0,late=0,fb=0,lfb=0;
  for(int r=0;r<seeds;r++){s0=mix(base+r);s1=mix(s0^inv);memset(t,0,n);uint64_t sa=0,sl=0;
   for(uint64_t i=0;i<m;i++){uint64_t pr=0;int d=0;Cl*c=cl;if(nc>1){double x=(rnd()>>11)*0x1p-53*tw;while(c<cl+nc-1&&x>=c->w){x-=c->w;c++;}}
    for(int j=0;j<c->n&&!d;j++){St*x=&c->s[j];uint8_t*b=t+x->at;
     if(x->k=='u'){for(int h=0;h<x->c;h++){pr++;uint64_t y=below(x->len);if(!b[y]){b[y]=1;d=1;break;}}}
     else if(x->k=='b'){b+=below(x->len/x->c)*x->c;for(int h=0;h<x->c;h++){pr++;if(!b[h]){b[h]=1;d=1;break;}}}
     else{uint8_t*e=b+below(x->len/x->c)*x->c;b+=below(x->len/x->c)*x->c;for(int h=0;h<x->c&&!d;h++){pr++;if(!b[h]){b[h]=1;d=1;break;}pr++;if(!e[h]){e[h]=1;d=1;}}}}
    if(!d){fb++;if(i>=m-w)lfb++;for(;;){pr++;uint64_t y=below(n);if(!t[y]){t[y]=1;break;}}}
    sa+=pr;if(i>=m-w)sl+=pr;}
   uint64_t used=0;for(uint64_t i=0;i<n;i++)used+=t[i];if(used!=m){puts("JUDGE ERROR");return 3;}
   all+=(double)sa/m;late+=(double)sl/w;}
  printf("%s %.4f %.3f %.6f %.5f\n",name,all/seeds,late/seeds,fb/seeds/m,lfb/seeds/w);fflush(stdout);}
}
