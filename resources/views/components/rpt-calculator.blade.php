<div x-data="rptCalculator()" class="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
    <div class="space-y-6">
        <!-- Market Value -->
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
            <!-- Property Kind -->
            <div>
                <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Property Kind</label>
                <select x-model="propertyKind" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                    <template x-for="kind in propertyKinds" :key="kind.id">
                        <option :value="kind.id" x-text="kind.name"></option>
                    </template>
                </select>
            </div>

            <!-- Property Type / Classification -->
            <div>
                <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Classification</label>
                <select x-model="propertyType" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                    <template x-for="type in propertyTypes" :key="type.id">
                        <option :value="type.id" x-text="type.name"></option>
                    </template>
                </select>
            </div>
        </div>

        <!-- Location -->
        <div>
            <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Location (LGU)</label>
            <select x-model="locationId" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                <template x-for="loc in locations" :key="loc.id">
                    <option :value="loc.id" x-text="loc.name"></option>
                </template>
            </select>
        </div>

        <!-- Payment Type -->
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

        <!-- Payment Timing -->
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

            <!-- Discount Input (Visible if Early) -->
            <div x-show="paymentTiming === 'early'" x-transition class="mt-4">
                <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Discount Rate (%)</label>
                <input type="number" x-model="discountRate" class="w-full px-4 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold">
            </div>

            <!-- Penalty Input (Visible if Late) -->
            <div x-show="paymentTiming === 'late'" x-transition class="mt-4">
                <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Months Delayed</label>
                <input type="number" x-model="monthsDelayed" class="w-full px-4 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold">
                <p class="text-[10px] text-slate-400 mt-1 font-medium italic">*2% penalty per month (max 72%)</p>
            </div>
        </div>

        <!-- Results -->
        <div x-show="totalTax > 0" x-transition class="mt-8 pt-8 border-t border-dashed border-slate-200">
            <div class="bg-slate-900 rounded-2xl p-6 text-center shadow-lg">
                <span class="text-slate-400 text-sm font-bold uppercase tracking-widest">Net Tax Payable</span>
                <div class="text-4xl font-black text-white mt-1" x-text="formatCurrency(totalTax)"></div>
            </div>
            
            <div class="mt-6 space-y-3">
                <div class="flex justify-between text-sm">
                    <span class="text-slate-500">Payment Period</span>
                    <span class="font-bold text-slate-700 uppercase" x-text="paymentType === 'annual' ? 'Full Year (4 Qtrs)' : startQuarter + (startQuarter == 1 ? 'st' : startQuarter == 2 ? 'nd' : startQuarter == 3 ? 'rd' : 'th') + ' to ' + endQuarter + (endQuarter == 1 ? 'st' : endQuarter == 2 ? 'nd' : endQuarter == 3 ? 'rd' : 'th') + ' Qtr'"></span>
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
                <div class="pt-3 border-t border-slate-100 flex justify-between text-xs">
                    <span class="text-slate-400 italic">Assessment Level: <span x-text="assessmentLevel + '%'"></span></span>
                    <span class="text-slate-400 italic">Assessed Value: <span x-text="formatCurrency(assessedValue)"></span></span>
                </div>
            </div>

            <button @click="if(!marketValue) { error = 'Please enter the market value to calculate.'; return; } error = null; openLeadModal()" class="w-full mt-8 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Download Official Breakdown PDF
            </button>
        </div>
    </div>
</div>

<script>
function rptCalculator() {
    return {
        marketValue: '',
        error: null,
        locationId: 1,
        propertyKind: 'land',
        propertyType: 'res',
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
            { id: 'res', name: 'Residential' },
            { id: 'com', name: 'Commercial' },
            { id: 'ind', name: 'Industrial' },
            { id: 'agr', name: 'Agricultural' }
        ],
        get assessmentLevel() {
            const kind = this.propertyKind;
            const type = this.propertyType;
            const value = this.marketValue;

            if (kind === 'land') {
                if (type === 'res') return 20;
                if (type === 'agr') return 40;
                return 50;
            }

            if (kind === 'machinery') {
                if (type === 'res') return 40;
                if (type === 'agr') return 40;
                return 80;
            }

            if (kind === 'building') {
                if (type === 'res') {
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
                if (type === 'com' || type === 'ind') {
                    if (value <= 300000) return 25;
                    if (value <= 500000) return 30;
                    if (value <= 750000) return 35;
                    if (value <= 1000000) return 40;
                    if (value <= 2000000) return 45;
                    if (value <= 5000000) return 50;
                    if (value <= 10000000) return 60;
                    return 70;
                }
                if (type === 'agr') {
                    if (value <= 175000) return 25;
                    if (value <= 300000) return 30;
                    if (value <= 500000) return 35;
                    if (value <= 750000) return 40;
                    if (value <= 1000000) return 45;
                    return 50;
                }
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
            // In production, this would trigger a direct download or a non-restrictive modal
            alert('Downloading your detailed RPT breakdown PDF directly. No email required!');
        }
    }
}
</script>
