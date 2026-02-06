#include<iostream>
using namespace std;
int main(){
    int t;
    cin>>t;
    while(t--){
        int l,a,b;
        cin>>l>>a>>b;
        int max=a;
        for(int i=1;i<=l;i++){
            int rem=(a+i*b)%l;
            if(rem>max){
                max=rem;
            }
        }
        cout<<max<<endl;
    }
    return 0;
}