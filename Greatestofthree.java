import java.util.Scanner;
public class Greatestofthree{
public static void main(String args[]){
int num1,num2,num3,max1,max;
Scanner sc=new Scanner(System.in);
System.out.println("Enter num1 :");
num1=sc.nextInt();
System.out.println("Enter num2 :");
num2=sc.nextInt();
System.out.println("Enter num3 :");
num3=sc.nextInt();
if(num1>num2){
max1=num1;}
else{
max1=num2;}
if(num3>max1){
max=num3;}
else{
max=max1;
}
System.out.println("Max of three num is :"+max);
}
}