"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Instagram, Mail, ShoppingBag } from "lucide-react";

export function GiveawayVerification() {
  const verificationSteps = [
    {
      id: 1,
      title: "Follow @gatorex.shop on Instagram",
      icon: Instagram,
      completed: true,
      description: "Stay connected with the GatorEx community"
    },
    {
      id: 2,
      title: "UF Email Verified",
      icon: Mail,
      completed: true,
      description: "Confirm your University of Florida status"
    },
    {
      id: 3,
      title: "Posted at least 1 item to sell",
      icon: ShoppingBag,
      completed: true,
      description: "Show you're an active marketplace member"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-orange-500 px-4 py-8 md:px-6 lg:px-8 relative overflow-hidden pattern-overlay">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-300/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-white">GatorEx</h1>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            iPhone 14 Launch Giveaway 🎉
          </h2>
          <p className="text-blue-100 text-lg font-medium">
            You're all set to enter! Complete verification below.
          </p>
        </div>

        {/* Main Verification Card */}
        <Card className="shadow-2xl border-0 glass-card rounded-2xl overflow-hidden animate-float">
          <CardHeader className="text-center pb-6 bg-gradient-to-r from-blue-50 to-orange-50">
            <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
              Verification Progress
            </CardTitle>
            <CardDescription className="text-gray-600 text-base">
              All requirements completed! You're eligible to enter.
            </CardDescription>
            
            {/* Progress Badge */}
            <div className="flex justify-center mt-6">
              <Badge 
                variant="secondary" 
                className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 px-6 py-3 text-base font-semibold rounded-full shadow-lg"
              >
                <Check className="w-5 h-5 mr-2" />
                3/3 Complete
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 p-8">
            {/* Verification Steps */}
            <div className="space-y-5">
              {verificationSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div
                    key={step.id}
                    className="flex items-start gap-5 p-6 rounded-xl bg-gradient-to-r from-green-50 via-green-50 to-blue-50 border border-green-200/50 shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    {/* Step Number & Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                        <Check className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                          <IconComponent 
                            className="w-5 h-5 text-blue-600" 
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 leading-tight text-lg">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 mt-2 text-base">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Checkmark */}
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Section */}
            <div className="pt-8 border-t border-gray-100">
              <div className="text-center space-y-6">
                <div className="bg-gradient-to-r from-blue-600 to-orange-500 rounded-2xl p-6 text-white shadow-xl">
                  <h3 className="font-bold text-xl mb-3">
                    🎯 Ready to Enter!
                  </h3>
                  <p className="text-blue-100 text-base leading-relaxed">
                    You've completed all verification steps. Click below to submit your entry for the iPhone 14 giveaway.
                  </p>
                </div>
                
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-orange-500 to-blue-600 hover:from-orange-600 hover:to-blue-700 text-white font-bold py-6 px-8 rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl text-lg border-0"
                >
                  Verify & Enter Giveaway
                </Button>
                
                <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                  By entering, you agree to GatorEx's Terms of Service and Privacy Policy.<br />
                  Winner will be announced on our Instagram page.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-10">
          <p className="text-white/80 text-base">
            Questions? Contact us at{" "}
            <a 
              href="mailto:support@gatorex.shop" 
              className="text-white font-semibold hover:text-orange-200 transition-colors duration-200 underline decoration-orange-300"
            >
              support@gatorex.shop
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}