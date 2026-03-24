<div x-data="rptCalculator()" class="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 max-w-2xl mx-auto">
    <!-- Progress Indicator -->
    <div class="flex items-center justify-between mb-8 px-2">
        <template x-for="s in [1, 2, 3]" :key="s">
            <div class="flex items-center flex-1 last:flex-none">
                <div 
                    :class="step >= s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'"
                    class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                    x-text="s"
                ></div>
                <div 
                    x-show="s < 3"
                    :class="step > s ? 'bg-blue-600' : 'bg-slate-100'"
                    class="h-1 flex-1 mx-2 rounded-full transition-all duration-300"
                ></div>
            </div>
        </template>
    </div>

    <div class="space-y-6">
        <!-- Step 1: Basic Info -->
        <div x-show="step === 1" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform translate-x-4" x-transition:enter-end="opacity-100 transform translate-x-0">
            <div class="space-y-6">
                <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl mb-6">
                    <div class="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-500 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                        </svg>
                        <p class="text-sm text-blue-700">
                            <strong>Tip:</strong> You can find the <strong>Fair Market Value</strong> on your latest Tax Declaration document.
                        </p>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Fair Market Value (PHP) <span class="text-red-500">*</span></label>
                    <div class="relative">
                        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₱</span>
                        <input 
                            type="number" 
                            x-model="marketValue" 
                            @input="error = null"
                            :class="error ? 'border-red-500 bg-red-50/30' : 'border-slate-100'"
                            class="w-full pl-10 pr-4 py-4 bg-slate-50 border-2 rounded-2xl focus:border-blue-500 outline-none text-xl font-bold"
                            placeholder="5,000,000"
                        >
                    </div>
                    <template x-if="error">
                        <p class="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-wider" x-text="error"></p>
                    </template>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Property Kind</label>
                        <select x-model="propertyKind" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                            <template x-for="kind in propertyKinds" :key="kind.id">
                                <option :value="kind.id" x-text="kind.name"></option>
                            </template>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Classification</label>
                        <select x-model="propertyType" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                            <template x-for="type in propertyTypes" :key="type.id">
                                <option :value="type.id" x-text="type.name"></option>
                            </template>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Location (LGU)</label>
                    <select x-model="locationId" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                        <template x-for="loc in locations" :key="loc.id">
                            <option :value="loc.id" x-text="loc.name"></option>
                        </template>
                    </select>
                </div>

                <button @click="nextStep()" class="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                    Next Step
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>

        <!-- Step 2: Payment Details -->
        <div x-show="step === 2" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform translate-x-4" x-transition:enter-end="opacity-100 transform translate-x-0">
            <div class="space-y-6">
                <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl mb-6">
                    <div class="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-500 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                        </svg>
                        <p class="text-sm text-blue-700">
                            <strong>Tip:</strong> Paying <strong>Early</strong> often grants you a discount of up to 20% depending on your LGU.
                        </p>
                    </div>
                </div>
                <div class="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100">
                    <label class="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Payment Type</label>
                    <div class="grid grid-cols-2 gap-3 mb-4">
                        <button 
                            @click="paymentType = 'annual'" 
                            :class="paymentType === 'annual' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'"
                            class="py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase"
                        >Annual</button>
                        <button 
                            @click="paymentType = 'quarterly'" 
                            :class="paymentType === 'quarterly' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'"
                            class="py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase"
                        >Quarterly</button>
                    </div>

                    <div x-show="paymentType === 'quarterly'" x-transition class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-[10px] font-bold text-slate-500 mb-1 uppercase">From Quarter</label>
                            <select x-model="startQuarter" class="w-full px-3 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold text-slate-700 text-sm">
                                <option value="1">1st Qtr</option>
                                <option value="2">2nd Qtr</option>
                                <option value="3">3rd Qtr</option>
                                <option value="4">4th Qtr</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-slate-500 mb-1 uppercase">To Quarter</label>
                            <select x-model="endQuarter" class="w-full px-3 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold text-slate-700 text-sm">
                                <option value="1" :disabled="startQuarter > 1">1st Qtr</option>
                                <option value="2" :disabled="startQuarter > 2">2nd Qtr</option>
                                <option value="3" :disabled="startQuarter > 3">3rd Qtr</option>
                                <option value="4" :disabled="startQuarter > 4">4th Qtr</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100">
                    <label class="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Payment Timing</label>
                    <div class="grid grid-cols-3 gap-3">
                        <button 
                            @click="paymentTiming = 'early'" 
                            :class="paymentTiming === 'early' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-slate-600 border-slate-200'"
                            class="py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase"
                        >Early</button>
                        <button 
                            @click="paymentTiming = 'on-time'" 
                            :class="paymentTiming === 'on-time' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200'"
                            class="py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase"
                        >On-Time</button>
                        <button 
                            @click="paymentTiming = 'late'" 
                            :class="paymentTiming === 'late' ? 'bg-red-600 text-white border-red-600' : 'bg-white text-slate-600 border-slate-200'"
                            class="py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase"
                        >Late</button>
                    </div>

                    <div x-show="paymentTiming === 'early'" x-transition class="mt-4">
                        <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Discount Rate (%)</label>
                        <input type="number" x-model="discountRate" class="w-full px-4 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold">
                    </div>

                    <div x-show="paymentTiming === 'late'" x-transition class="mt-4">
                        <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Months Delayed</label>
                        <input type="number" x-model="monthsDelayed" class="w-full px-4 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold">
                    </div>
                </div>

                <div class="flex gap-4">
                    <button @click="step = 1" class="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                        Back
                    </button>
                    <button @click="calculate()" class="flex-[2] bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                        Calculate Tax
                    </button>
                </div>
            </div>
        </div>

        <!-- Step 3: Results -->
        <div x-show="step === 3" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform translate-x-4" x-transition:enter-end="opacity-100 transform translate-x-0">
            <div class="space-y-6">
                <div class="bg-slate-900 rounded-2xl p-8 text-center shadow-lg">
                    <span class="text-slate-400 text-sm font-bold uppercase tracking-widest">Net Tax Payable</span>
                    <div class="text-5xl font-black text-white mt-2" x-text="formatCurrency(totalTax)"></div>
                </div>
                
                <div class="bg-slate-50 rounded-2xl p-6 space-y-4">
                    <div class="flex justify-between text-sm">
                        <span class="text-slate-500">Payment Period</span>
                        <span class="font-bold text-slate-700 uppercase text-right" x-text="paymentType === 'annual' ? 'Full Year (4 Qtrs)' : startQuarter + (startQuarter == 1 ? 'st' : startQuarter == 2 ? 'nd' : startQuarter == 3 ? 'rd' : 'th') + ' to ' + endQuarter + (endQuarter == 1 ? 'st' : endQuarter == 2 ? 'nd' : endQuarter == 3 ? 'rd' : 'th') + ' Qtr'"></span>
                    </div>
                    <div class="flex justify-between text-sm">
                        <span class="text-slate-500">Sub-total (Basic + SEF)</span>
                        <span class="font-bold text-slate-700" x-text="formatCurrency(subTotal)"></span>
                    </div>
                    <div x-show="discount > 0" class="flex justify-between text-sm text-green-600 font-bold">
                        <span>Discount</span>
                        <span x-text="'- ' + formatCurrency(discount)"></span>
                    </div>
                    <div x-show="penalty > 0" class="flex justify-between text-sm text-red-600 font-bold">
                        <span>Penalty</span>
                        <span x-text="'+ ' + formatCurrency(penalty)"></span>
                    </div>
                    <div class="pt-4 border-t border-slate-200 flex flex-col gap-1 text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                        <div class="flex justify-between">
                            <span>Assessment Level:</span>
                            <span x-text="assessmentLevel + '%'"></span>
                        </div>
                        <div class="flex justify-between">
                            <span>Assessed Value:</span>
                            <span x-text="formatCurrency(assessedValue)"></span>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col gap-3">
                    <button @click="openLeadModal()" class="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
                        </svg>
                        Download Detailed PDF
                    </button>
                    <button @click="step = 1; marketValue = '';" class="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                        New Calculation
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
function rptCalculator() {
    return {
        step: 1,
        marketValue: '',
        error: null,
        locationId: 1,
        propertyKind: 'land',
        propertyType: 'R',
        paymentType: 'annual',
        startQuarter: 1,
        endQuarter: 4,
        paymentTiming: 'on-time',
        discountRate: 10,
        monthsDelayed: 0,
        locations: [
            { id: 1, name: 'Quezon City', rate: 2.0 },
            { id: 2, name: 'Makati City', rate: 2.0 },
            { id: 3, name: 'Cavite', rate: 1.0 }
        ],
        propertyKinds: [
            { id: 'land', name: 'Land' },
            { id: 'building', name: 'Building' },
            { id: 'machinery', name: 'Machinery' },
            { id: 'others', name: 'Others' }
        ],
        propertyTypes: [
            { id: 'R', name: 'Residential' },
            { id: 'A', name: 'Agricultural' },
            { id: 'C', name: 'Commercial' },
            { id: 'I', name: 'Industrial' },
            { id: 'M', name: 'Mineral' },
            { id: 'S', name: 'Special' }
        ],
        nextStep() {
            if (!this.marketValue) {
                this.error = 'Please enter the market value.';
                return;
            }
            this.error = null;
            this.step = 2;
        },
        calculate() {
            this.step = 3;
        },
        get assessmentLevel() {
            const kind = this.propertyKind;
            const type = this.propertyType;
            const value = this.marketValue;

            if (kind === 'land') {
                if (type === 'R') return 20;
                if (type === 'A') return 40;
                if (type === 'C' || type === 'I' || type === 'M') return 50;
                if (type === 'S') return 10;
                return 20;
            }

            if (kind === 'machinery') {
                if (type === 'R') return 40;
                if (type === 'A') return 40;
                if (type === 'S') return 10;
                return 80;
            }

            if (kind === 'building') {
                if (type === 'R') {
                    if (value <= 175000) return 0;
                    if (value <= 300000) return 10;
                    if (value <= 500000) return 20;
                    if (value <= 750000) return 25;
                    if (value <= 1000000) return 30;
                    if (value <= 2000000) return 35;
                    if (value <= 5000000) return 40;
                    if (value <= 10000000) return 50;
                    return 60;
                }
                if (type === 'C' || type === 'I' || type === 'M') {
                    if (value <= 300000) return 25;
                    if (value <= 500000) return 30;
                    if (value <= 750000) return 35;
                    if (value <= 1000000) return 40;
                    if (value <= 2000000) return 45;
                    if (value <= 5000000) return 50;
                    if (value <= 10000000) return 60;
                    return 70;
                }
                if (type === 'A') {
                    if (value <= 175000) return 25;
                    if (value <= 300000) return 30;
                    if (value <= 500000) return 35;
                    if (value <= 750000) return 40;
                    if (value <= 1000000) return 45;
                    return 50;
                }
                if (type === 'S') return 10;
            }
            return 20;
        },
        get assessedValue() {
            return this.marketValue * (this.assessmentLevel / 100);
        },
        get basicTax() {
            const rate = this.locations.find(l => l.id == this.locationId).rate;
            return this.assessedValue * (rate / 100);
        },
        get subTotal() {
            const annualSubTotal = this.basicTax + (this.assessedValue * 0.01);
            const numQuarters = this.paymentType === 'annual' ? 4 : Math.max(1, parseInt(this.endQuarter) - parseInt(this.startQuarter) + 1);
            return (annualSubTotal / 4) * numQuarters;
        },
        get discount() {
            if (this.paymentTiming !== 'early') return 0;
            return this.subTotal * (this.discountRate / 100);
        },
        get penalty() {
            if (this.paymentTiming !== 'late') return 0;
            const penaltyRate = Math.min(this.monthsDelayed * 2, 72);
            return this.subTotal * (penaltyRate / 100);
        },
        get totalTax() {
            return this.subTotal - this.discount + this.penalty;
        },
        formatCurrency(val) {
            return '₱' + Number(val).toLocaleString();
        },
        openLeadModal() {
            alert('Downloading your detailed RPT breakdown PDF directly. No email required!');
        }
    }
}
</script>

