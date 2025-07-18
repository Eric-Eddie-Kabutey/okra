"use client"; // This is a client component due to form state and interaction

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

// --- 1. Form Validation Schema with Zod ---
const formSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters." }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters." }),
  phoneNumber: z.string().min(10, { message: "Please enter a valid phone number." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  inquiryType: z.string().nonempty({ message: "Please select an inquiry type." }),
  additionalInfo: z.string().min(10, { message: "Please provide at least 10 characters." }),
});

export default function ContactHero() {
    const inquiryOptions = [ 'Sales', 'Support', 'Partnerships', 'Media', 'Other' ];
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          firstName: "",
          lastName: "",
          phoneNumber: "",
          email: "",
          inquiryType: "",
          additionalInfo: "",
        },
    });
    
     function onSubmit(values: z.infer<typeof formSchema>) {
        // This is where you would handle form submission, e.g., send data to an API.
        console.log(values);
        alert('Form submitted! Check the console for the data.');
      }
    return (
        <section className="relative">
            {/* bg cover, covering 95vh of screen  */}
            <div className="bg-[#eee9ff] absolute top-0 left-0 bottom-0 right-0 h-[656px] -z-1"></div>

            {/* contact form */}
            <div className=' container mx-auto max-w-5xl pt-50 pb-20 px-4'>
                    {/* Header */}
                    <div className="text-start mb-12">
                    <p className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-2">
                        get in touch
                    </p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">
                        contact our team
                    </h2>
                </div>
                
                {/* form */}
                <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-lg">
                            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                                
                                {/* Left Column: Description */}
                                <div className="lg:w-1/3">
                                    <p className="text-slate-600 leading-relaxed">
                                        Our sales and support teams are more than happy to answer your questions and discuss our products and integrations. Send us a message, and we will get back to you as soon as possible.
                                    </p>
                                </div>
                
                                {/* Right Column: Form Fields */}
                                <div className="lg:w-2/3">
                                    <Form {...form}>
                                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                                <FormField name="firstName" control={form.control} render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>First name*</FormLabel>
                                                        <FormControl><Input placeholder="John" className='bg-[#f5f8fa]' {...field} /></FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}/>
                                                <FormField name="lastName" control={form.control} render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Last name*</FormLabel>
                                                        <FormControl><Input placeholder="Doe" className='bg-[#f5f8fa]' {...field} /></FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}/>
                                            </div>
                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                                <FormField name="phoneNumber" control={form.control} render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Phone number*</FormLabel>
                                                        <FormControl><Input placeholder="+123 456 7890" className='bg-[#f5f8fa]' {...field} /></FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}/>
                                                <FormField name="email" control={form.control} render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Email*</FormLabel>
                                                        <FormControl><Input placeholder="contact@workemail.com" className='bg-[#f5f8fa]' {...field} /></FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}/>
                                            </div>
                                            <FormField name="inquiryType" control={form.control} render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Inquiry Type*</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger className='bg-[#f5f8fa]'><SelectValue placeholder="Please Select" className='bg-[#f5f8fa]' /></SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            {inquiryOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}/>
                                            <FormField name="additionalInfo" control={form.control} render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Additional information*</FormLabel>
                                                    <FormControl>
                                                        <Textarea placeholder="We would like to..." className="min-h-[120px] bg-[#f5f8fa]" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}/>
                                            <div className="text-right">
                                               <Button type="submit" size="lg" className="bg-indigo-600 hover:bg-indigo-700 w-full sm:w-auto">Submit</Button>
                                            </div>
                                        </form>
                                    </Form>
                                </div>
                            </div>
                        </div>
                        <div className="text-center mt-6">
                            <a href="#" className="text-sm text-indigo-600 font-semibold hover:underline">
                             ⚡ Create your own free forms to generate leads from your website.
                            </a>
                        </div>
                  
                </div>
        </section>
    )
}