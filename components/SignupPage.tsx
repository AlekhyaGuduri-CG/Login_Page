'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Eye, EyeOff, Check, X, Sparkles, Send, BarChart3 } from 'lucide-react';
import campaignImage from 'figma:asset/9869e2b29b419130f9da8215ccf3eca74277b98f.png';

interface SignupPageProps {
  onSwitchToLogin: () => void;
}

export function SignupPage({ onSwitchToLogin }: SignupPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: '',
    role: '',
    agreeToTerms: false,
    subscribeNewsletter: true
  });

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const passwordMatch = formData.password && formData.confirmPassword && formData.password === formData.confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeToTerms) {
      alert('Please accept the terms and conditions');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Handle signup logic here
    console.log('Signup submitted:', formData);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Branding */}
      <div className="bg-[#1C489C] flex items-center justify-center p-8 lg:p-12">
        <div className="text-center max-w-md">
          <div className="flex items-center justify-center mb-8">
            <div className="w-32 h-32 flex items-center justify-center">
              <img 
                src={campaignImage} 
                alt="AI Email Campaign Platform" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <h1 className="text-4xl text-[#FFFFFF] mb-4">CampaignMaster</h1>
          <p className="text-xl text-[#C3D5F5] mb-12">Everything You Need in One Place</p>
          
          {/* Step-by-step visual process */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4 bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="bg-white/30 p-2 rounded-lg flex-shrink-0">
                <span className="text-[#FFFFFF] text-lg">1</span>
              </div>
              <div className="flex items-center space-x-3">
                <Sparkles className="w-6 h-6 text-[#FFFFFF]" />
                <p className="text-[#FFFFFF]">AI writes your emails</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="bg-white/30 p-2 rounded-lg flex-shrink-0">
                <span className="text-[#FFFFFF] text-lg">2</span>
              </div>
              <div className="flex items-center space-x-3">
                <Send className="w-6 h-6 text-[#FFFFFF]" />
                <p className="text-[#FFFFFF]">Send to your audience</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="bg-white/30 p-2 rounded-lg flex-shrink-0">
                <span className="text-[#FFFFFF] text-lg">3</span>
              </div>
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-6 h-6 text-[#FFFFFF]" />
                <p className="text-[#FFFFFF]">Watch results grow</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex items-center justify-center p-8 lg:p-12 bg-[#F5F7FA]">
        <div className="w-full max-w-lg">
          {/* Signup Card */}
          <Card className="shadow-lg border-0 bg-white">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-3xl text-[#333333]">Get Started Free</CardTitle>
              <CardDescription className="text-[#8B94A3]">
                Join thousands growing their business
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Social Signup */}
              <div className="space-y-3">
                <Button variant="outline" className="w-full h-12 border-[#D1D9E4] hover:bg-gray-50 text-[#333333]">
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Sign up with Google
                </Button>
                
                <Button variant="outline" className="w-full h-12 border-[#D1D9E4] hover:bg-gray-50 text-[#333333]">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  Sign up with Apple
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-[#8B94A3]">Or use email</span>
                </div>
              </div>

              {/* Signup Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-[#333333]">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="h-12 border-[#D1D9E4] placeholder:text-[#8B94A3] text-[#333333]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-[#333333]">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="h-12 border-[#D1D9E4] placeholder:text-[#8B94A3] text-[#333333]"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#333333]">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12 border-[#D1D9E4] placeholder:text-[#8B94A3] text-[#333333]"
                    required
                  />
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-[#333333]">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="h-12 pr-10 border-[#D1D9E4] placeholder:text-[#8B94A3] text-[#333333]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#8B94A3] hover:text-[#333333]"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {formData.password && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#8B94A3]">Strength</span>
                        <span className={`${passwordStrength >= 75 ? 'text-green-600' : passwordStrength >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {passwordStrength >= 75 ? 'Strong' : passwordStrength >= 50 ? 'Good' : 'Weak'}
                        </span>
                      </div>
                      <Progress value={passwordStrength} className="h-2" />
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[#333333]">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="h-12 pr-10 border-[#D1D9E4] placeholder:text-[#8B94A3] text-[#333333]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#8B94A3] hover:text-[#333333]"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                    {formData.confirmPassword && (
                      <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                        {passwordMatch ? (
                          <Check className="w-5 h-5 text-green-600" />
                        ) : (
                          <X className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Optional Fields */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-[#333333]">Company (Optional)</Label>
                    <Input
                      id="company"
                      placeholder="Your company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="h-12 border-[#D1D9E4] placeholder:text-[#8B94A3] text-[#333333]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-[#333333]">Role (Optional)</Label>
                    <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                      <SelectTrigger className="h-12 border-[#D1D9E4] text-[#333333]">
                        <SelectValue placeholder="What's your role?" className="text-[#8B94A3]" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="marketing-manager">Marketing Manager</SelectItem>
                        <SelectItem value="marketing-director">Marketing Director</SelectItem>
                        <SelectItem value="business-owner">Business Owner</SelectItem>
                        <SelectItem value="freelancer">Freelancer</SelectItem>
                        <SelectItem value="agency">Agency</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => setFormData({ ...formData, agreeToTerms: checked as boolean })}
                      className="mt-1"
                    />
                    <Label htmlFor="terms" className="text-sm text-[#8B94A3] leading-5">
                      I agree to the{' '}
                      <button type="button" className="text-[#30C7D5] hover:underline">Terms</button>
                      {' '}and{' '}
                      <button type="button" className="text-[#30C7D5] hover:underline">Privacy Policy</button>
                    </Label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="newsletter"
                      checked={formData.subscribeNewsletter}
                      onCheckedChange={(checked) => setFormData({ ...formData, subscribeNewsletter: checked as boolean })}
                      className="mt-1"
                    />
                    <Label htmlFor="newsletter" className="text-sm text-[#8B94A3] leading-5">
                      Send me tips and updates
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="w-full h-12 bg-[#F5F7FA] hover:bg-[#E8ECF0] text-[#333333] border border-[#D1D9E4]">
                  Create Free Account
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-[#8B94A3]">
              Already have an account?{' '}
              <button 
                onClick={onSwitchToLogin}
                className="text-[#30C7D5] hover:underline"
              >
                Sign in
              </button>
            </p>
          </div>

          {/* Simple benefits */}
          <div className="mt-8 text-center">
            <p className="text-xs text-[#8B94A3] mb-3">✓ Free to start ✓ No credit card ✓ Cancel anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
}