import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import { X } from 'lucide-react';
import { CustomerOrder, Country, Product, OrderStatus, CreatedBy } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';

interface Props {
  order?: CustomerOrder | null;
  onClose: () => void;
}

type FormValues = Omit<CustomerOrder, 'id' | 'totalAmount' | 'orderDate'>;

const COUNTRIES: Country[] = ['United States', 'Canada', 'Australia', 'Singapore', 'Hong Kong'];
const PRODUCTS: Product[] = [
  'Fiber Internet 300 Mbps',
  '5G Unlimited Mobile Plan',
  'Fiber Internet 1 Gbps',
  'Business Internet 500 Mbps',
  'VoIP Corporate Package',
];
const STATUSES: OrderStatus[] = ['Pending', 'In progress', 'Completed'];
const CREATORS: CreatedBy[] = [
  'Mr. Michael Harris',
  'Mr. Ryan Cooper',
  'Ms. Olivia Carter',
  'Mr. Lucas Martin',
];

export default function OrderFormModal({ order, onClose }: Props) {
  const { addOrder, updateOrder } = useOrderStore();
  const isEdit = !!order;

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      emailId: '',
      phoneNumber: '',
      streetAddress: '',
      city: '',
      stateProvince: '',
      postalCode: '',
      country: 'United States',
      product: 'Fiber Internet 300 Mbps',
      quantity: 1,
      unitPrice: 0,
      status: 'Pending',
      createdBy: 'Mr. Michael Harris',
    },
  });

  useEffect(() => {
    if (order) {
      reset({
        firstName: order.firstName,
        lastName: order.lastName,
        emailId: order.emailId,
        phoneNumber: order.phoneNumber,
        streetAddress: order.streetAddress,
        city: order.city,
        stateProvince: order.stateProvince,
        postalCode: order.postalCode,
        country: order.country,
        product: order.product,
        quantity: order.quantity,
        unitPrice: order.unitPrice,
        status: order.status,
        createdBy: order.createdBy,
      });
    }
  }, [order, reset]);

  const quantity = watch('quantity') ?? 0;
  const unitPrice = watch('unitPrice') ?? 0;
  const totalAmount = Number(quantity) * Number(unitPrice);

  const onSubmit = (data: FormValues) => {
    const record: CustomerOrder = {
      id: order?.id ?? uuidv4(),
      ...data,
      quantity: Number(data.quantity),
      unitPrice: Number(data.unitPrice),
      totalAmount,
      orderDate: order?.orderDate ?? new Date().toISOString(),
    };
    if (isEdit) {
      updateOrder(record);
    } else {
      addOrder(record);
    }
    onClose();
  };

  const inputClass = (hasError?: boolean) =>
    `w-full border ${hasError ? 'border-red-400 focus:ring-red-300' : 'border-slate-200 focus:ring-brand-400'} rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 transition`;

  const labelClass = 'block text-xs font-medium text-slate-600 mb-1';

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-start justify-center z-50 overflow-y-auto py-10 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-semibold text-slate-800">{isEdit ? 'Edit Order' : 'Create Order'}</h2>
            <p className="text-xs text-slate-400 mt-0.5">Fill in the fields below to {isEdit ? 'update' : 'create'} an order</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-6 max-h-[70vh] overflow-y-auto">

            {/* Customer Information */}
            <section>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 pb-2 border-b border-slate-100">
                Customer Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>First Name <span className="text-red-400">*</span></label>
                  <input
                    {...register('firstName', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.firstName)}
                    placeholder="John"
                  />
                  {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Last Name <span className="text-red-400">*</span></label>
                  <input
                    {...register('lastName', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.lastName)}
                    placeholder="Doe"
                  />
                  {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Email ID <span className="text-red-400">*</span></label>
                  <input
                    {...register('emailId', { required: 'Please fill the field' })}
                    type="email"
                    className={inputClass(!!errors.emailId)}
                    placeholder="john@example.com"
                  />
                  {errors.emailId && <p className="text-xs text-red-500 mt-1">{errors.emailId.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Phone Number <span className="text-red-400">*</span></label>
                  <input
                    {...register('phoneNumber', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.phoneNumber)}
                    placeholder="+1 555 000 0000"
                  />
                  {errors.phoneNumber && <p className="text-xs text-red-500 mt-1">{errors.phoneNumber.message}</p>}
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Street Address <span className="text-red-400">*</span></label>
                  <input
                    {...register('streetAddress', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.streetAddress)}
                    placeholder="123 Main St"
                  />
                  {errors.streetAddress && <p className="text-xs text-red-500 mt-1">{errors.streetAddress.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>City <span className="text-red-400">*</span></label>
                  <input
                    {...register('city', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.city)}
                    placeholder="New York"
                  />
                  {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>State / Province <span className="text-red-400">*</span></label>
                  <input
                    {...register('stateProvince', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.stateProvince)}
                    placeholder="NY"
                  />
                  {errors.stateProvince && <p className="text-xs text-red-500 mt-1">{errors.stateProvince.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Postal Code <span className="text-red-400">*</span></label>
                  <input
                    {...register('postalCode', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.postalCode)}
                    placeholder="10001"
                  />
                  {errors.postalCode && <p className="text-xs text-red-500 mt-1">{errors.postalCode.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Country <span className="text-red-400">*</span></label>
                  <select
                    {...register('country', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.country)}
                  >
                    {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.country && <p className="text-xs text-red-500 mt-1">{errors.country.message}</p>}
                </div>
              </div>
            </section>

            {/* Order Information */}
            <section>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 pb-2 border-b border-slate-100">
                Order Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className={labelClass}>Choose Product <span className="text-red-400">*</span></label>
                  <select
                    {...register('product', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.product)}
                  >
                    {PRODUCTS.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {errors.product && <p className="text-xs text-red-500 mt-1">{errors.product.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Quantity <span className="text-red-400">*</span></label>
                  <input
                    type="number"
                    min={1}
                    {...register('quantity', { required: 'Please fill the field', min: { value: 1, message: 'Min 1' } })}
                    className={inputClass(!!errors.quantity)}
                  />
                  {errors.quantity && <p className="text-xs text-red-500 mt-1">{errors.quantity.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Unit Price <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">$</span>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      {...register('unitPrice', { required: 'Please fill the field', min: { value: 0, message: 'Min 0' } })}
                      className={`${inputClass(!!errors.unitPrice)} pl-7`}
                      placeholder="0.00"
                    />
                  </div>
                  {errors.unitPrice && <p className="text-xs text-red-500 mt-1">{errors.unitPrice.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Total Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-medium">$</span>
                    <input
                      type="text"
                      readOnly
                      value={totalAmount.toFixed(2)}
                      className="w-full border border-slate-100 rounded-lg pl-7 pr-3 py-2 text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Status <span className="text-red-400">*</span></label>
                  <select
                    {...register('status', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.status)}
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.status && <p className="text-xs text-red-500 mt-1">{errors.status.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Created By <span className="text-red-400">*</span></label>
                  <select
                    {...register('createdBy', { required: 'Please fill the field' })}
                    className={inputClass(!!errors.createdBy)}
                  >
                    {CREATORS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.createdBy && <p className="text-xs text-red-500 mt-1">{errors.createdBy.message}</p>}
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition font-medium"
            >
              {isEdit ? 'Update Order' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
