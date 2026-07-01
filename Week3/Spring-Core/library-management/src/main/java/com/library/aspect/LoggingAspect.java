package com.library.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;

@Aspect
public class LoggingAspect {

    @Around("execution(* com.library.service.BookService.*(..))")
    public Object logTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.nanoTime();
        System.out.println("Before method : " + joinPoint.getSignature().getName());

        Object out = joinPoint.proceed();

        long end = System.nanoTime();
        System.out.println("After method  : " + joinPoint.getSignature().getName());
        System.out.println("Time taken ns : " + (end - start));
        return out;
    }
}
