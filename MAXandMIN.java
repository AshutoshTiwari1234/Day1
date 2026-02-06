public class MAXandMIN{
public static void main(String args[]){
int[] arr[5]={23,43,11,24,51};
int min=[0],max=arr[0];
for(int i=1;i<5;i++){
if(arr[i]>max){
max=arr[i];
}
}
for(int i=1;i<5;i++){
if(arr[i]<min){
min=arr[i];
}
}
System.out.println("maximum element in array is  :"+max);
System.out.println("minimum element in the array is  :"+min);
}
}