<div x-data="rptCalculator()" class="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
    <div class="space-y-6">
        <!-- Market Value -->
        <div>
            <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Fair Market Value (PHP)</label>
            <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₱</span>
                <input 
                    type="number" 
                    x-model="marketValue" 
                    class="w-full pl-10 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none text-xl font-bold"
                    placeholder="5,000,000"
                >
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Location -->
            <div>
                <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Location (LGU)</label>
                <select x-model="locationId" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                    <template x-for="loc in locations" :key="loc.id">
                        <option :value="loc.id" x-text="loc.name"></option>
                    </template>
                </select>
            </div>

            <!-- Property Type -->
            <div>
                <label class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Property Type</label>
                <select x-model="propertyType" class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-semibold">
                    <template x-for="type in propertyTypes" :key="type.id">
                        <option :value="type.id" x-text="type.name"></option>
                    </template>
                </select>
            </div>
        </div>

        <!-- Results -->
        <div x-show="totalTax > 0" x-transition class="mt-8 pt-8 border-t border-dashed border-slate-200">
            <div class="bg-blue-50 rounded-2xl p-6 text-center">
                <span class="text-blue-600 text-sm font-bold uppercase tracking-widest">Estimated Annual Tax</span>
                <div class="text-4xl font-black text-slate-900 mt-1" x-text="formatCurrency(totalTax)"></div>
            </div>
            
            <div class="mt-6 space-y-3">
                <div class="flex justify-between text-sm">
                    <span class="text-slate-500">Assessed Value</span>
                    <span class="font-bold text-slate-700" x-text="formatCurrency(assessedValue)"></span>
                </div>
                <div class="flex justify-between text-sm">
                    <span class="text-slate-500">Basic RPT</span>
                    <span class="font-bold text-slate-700" x-text="formatCurrency(basicTax)"></span>
                </div>
            </div>

            <button @click="openLeadModal()" class="w-full mt-8 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all">
                Download Full Breakdown PDF
            </button>
        </div>
    </div>
</div>

<script>
function rptCalculator() {
    return {
        marketValue: 0,
        locationId: 1,
        propertyType: 'res',
        locations: [
            { id: 1, name: 'Quezon City', rate: 2.0 },
            { id: 2, name: 'Makati City', rate: 2.0 },
            { id: 3, name: 'Cavite', rate: 1.0 }
        ],
        propertyTypes: [
            { id: 'res', name: 'Residential', level: 20 },
            { id: 'com', name: 'Commercial', level: 50 }
        ],
        get assessedValue() {
            const level = this.propertyTypes.find(t => t.id === this.propertyType).level;
            return this.marketValue * (level / 100);
        },
        get basicTax() {
            const rate = this.locations.find(l => l.id == this.locationId).rate;
            return this.assessedValue * (rate / 100);
        },
        get totalTax() {
            return this.basicTax + (this.assessedValue * 0.01);
        },
        formatCurrency(val) {
            return '₱' + Number(val).toLocaleString();
        },
        openLeadModal() {
            // Logic to open lead capture modal
        }
    }
}
</script>
